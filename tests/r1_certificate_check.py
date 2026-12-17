"""PCT R1: exact minimax OR-query cost vs pure set-cover cost.
Noiseless resettable tests; arbitrary binary defect vectors; fixed admissible masks.
None means the property cannot be identified for every possible vector.
"""
from functools import lru_cache
from random import Random
from math import inf


def verify(n, target, tests):
    hypotheses = range(1 << n)
    goal = sum(1 << h for h in hypotheses if not h & target)
    outcomes = [sum(1 << h for h in hypotheses if h & q) for q in tests]

    @lru_cache(None)
    def minimax(v):
        if not (v & goal) or not (v & ~goal):
            return 0
        ans = inf
        for m in outcomes:
            a, b = v & m, v & ~m
            if a and b:
                ans = min(ans, 1 + max(minimax(a), minimax(b)))
        return ans

    @lru_cache(None)
    def cover(left):
        if not left:
            return 0
        return min((1 + cover(left & ~q) for q in tests
                    if not q & ~target and q & left), default=inf)

    a, b = minimax((1 << (1 << n)) - 1), cover(target)
    assert a == b, (n, target, tests, a, b)
    return a


if __name__ == '__main__':
    exhaustive = randomized = impossible = 0
    for n in range(1, 4):
        all_tests = list(range(1, 1 << n))
        for family in range(1 << len(all_tests)):
            tests = [q for i, q in enumerate(all_tests) if family & (1 << i)]
            for target in all_tests:
                impossible += verify(n, target, tests) == inf
                exhaustive += 1
    r = Random(20261216)
    for n in range(1, 7):
        for _ in range(30):
            target = r.randrange(1, 1 << n)
            tests = [q for q in range(1, 1 << n) if r.random() < .18]
            impossible += verify(n, target, tests) == inf
            randomized += 1
    print(f'PASS: {exhaustive} exhaustive + {randomized} randomized instances; '
          f'{impossible} impossible instances included.')

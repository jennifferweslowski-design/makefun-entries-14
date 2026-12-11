import sys

def main():
    data = sys.stdin.buffer.read().split()
    if not data:
        return
    it = iter(data)
    n = int(next(it)); m = int(next(it))
    if n <= 1:
        print(0); return
    edges = []
    for _ in range(m):
        try:
            u = int(next(it)); v = int(next(it)); w = int(next(it))
        except StopIteration:
            break
        if u != v:
            edges.append((w, u, v))
    edges.sort()
    parent = list(range(n)); rank = [0] * n
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    total = 0; taken = 0
    for w, u, v in edges:
        ru, rv = find(u), find(v)
        if ru == rv:
            continue
        if rank[ru] < rank[rv]:
            ru, rv = rv, ru
        parent[rv] = ru
        if rank[ru] == rank[rv]:
            rank[ru] += 1
        total += w; taken += 1
        if taken == n - 1:
            break
    print(total if taken == n - 1 else -1)

main()

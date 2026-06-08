// ========================================
// Algorithm Data & Metadata
// ========================================

export interface AlgorithmInfo {
  name: string;
  definition: string;
  workingPrinciple: string;
  advantages: string[];
  disadvantages: string[];
  timeComplexity: { best: string; average: string; worst: string };
  spaceComplexity: string;
  realWorldApplications: string[];
  pseudocode: string;
  code: { cpp: string; java: string; javascript: string };
}

// ========================================
// SORTING ALGORITHMS DATA
// ========================================

export const sortingAlgorithms: Record<string, AlgorithmInfo> = {
  bubble: {
    name: "Bubble Sort",
    definition: "Bubble Sort is a simple comparison-based sorting algorithm that repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order.",
    workingPrinciple: "The algorithm works by making multiple passes through the array. In each pass, it compares adjacent pairs and swaps them if needed. After each pass, the largest unsorted element 'bubbles up' to its correct position.",
    advantages: [
      "Simple to understand and implement",
      "Stable sorting algorithm",
      "In-place sorting (no extra memory)",
      "Can detect already sorted arrays (optimized version)"
    ],
    disadvantages: [
      "Very slow for large datasets - O(n²)",
      "Not suitable for real-world applications",
      "Too many swaps compared to other algorithms"
    ],
    timeComplexity: { best: "O(n)", average: "O(n²)", worst: "O(n²)" },
    spaceComplexity: "O(1)",
    realWorldApplications: [
      "Educational purposes",
      "Small datasets sorting",
      "Nearly sorted arrays detection"
    ],
    pseudocode: `procedure bubbleSort(A: list)
  n = length(A)
  for i = 0 to n-1 do
    swapped = false
    for j = 0 to n-i-2 do
      if A[j] > A[j+1] then    ← Compare
        swap(A[j], A[j+1])      ← Swap
        swapped = true
    if not swapped then break   ← Optimized
  return A`,
    code: {
      cpp: `void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}`,
      java: `void bubbleSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) {
        boolean swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}`,
      javascript: `function bubbleSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                swapped = true;
            }
        }
        if (!swapped) break;
    }
    return arr;
}`
    }
  },
  selection: {
    name: "Selection Sort",
    definition: "Selection Sort divides the input list into a sorted and unsorted region, and repeatedly selects the smallest element from the unsorted region to append to the sorted region.",
    workingPrinciple: "The algorithm maintains two sub-arrays: sorted (left) and unsorted (right). It finds the minimum element from the unsorted part and places it at the beginning of the unsorted part, expanding the sorted region by one.",
    advantages: [
      "Simple to implement",
      "Performs well on small lists",
      "In-place sorting algorithm",
      "Minimum number of swaps (O(n))"
    ],
    disadvantages: [
      "O(n²) time complexity in all cases",
      "Not stable by default",
      "Not adaptive - same time for sorted arrays"
    ],
    timeComplexity: { best: "O(n²)", average: "O(n²)", worst: "O(n²)" },
    spaceComplexity: "O(1)",
    realWorldApplications: [
      "Small arrays where swap cost is high",
      "Memory-limited systems",
      "Systems where write operations are costly"
    ],
    pseudocode: `procedure selectionSort(A: list)
  n = length(A)
  for i = 0 to n-1 do
    minIdx = i
    for j = i+1 to n-1 do
      if A[j] < A[minIdx] then  ← Find min
        minIdx = j
    swap(A[i], A[minIdx])       ← Place min
  return A`,
    code: {
      cpp: `void selectionSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx])
                minIdx = j;
        }
        swap(arr[i], arr[minIdx]);
    }
}`,
      java: `void selectionSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx])
                minIdx = j;
        }
        int temp = arr[minIdx];
        arr[minIdx] = arr[i];
        arr[i] = temp;
    }
}`,
      javascript: `function selectionSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        for (let j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx])
                minIdx = j;
        }
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
    }
    return arr;
}`
    }
  },
  insertion: {
    name: "Insertion Sort",
    definition: "Insertion Sort builds the final sorted array one item at a time by picking each element and inserting it into its correct position among previously sorted elements.",
    workingPrinciple: "The algorithm iterates through the array, and for each element, it finds the correct position in the sorted portion (left side) by shifting elements as needed, then inserts it there.",
    advantages: [
      "Simple implementation",
      "Efficient for small datasets",
      "Adaptive - O(n) for nearly sorted arrays",
      "Stable sorting algorithm",
      "Online - can sort as data arrives"
    ],
    disadvantages: [
      "O(n²) worst case complexity",
      "Slow for large unsorted datasets",
      "Many shifts required for reverse-sorted arrays"
    ],
    timeComplexity: { best: "O(n)", average: "O(n²)", worst: "O(n²)" },
    spaceComplexity: "O(1)",
    realWorldApplications: [
      "Small datasets or nearly sorted data",
      "Online sorting (streaming data)",
      "Used internally by TimSort and IntroSort",
      "Card game sorting analogy"
    ],
    pseudocode: `procedure insertionSort(A: list)
  for i = 1 to length(A)-1 do
    key = A[i]                  ← Pick element
    j = i - 1
    while j >= 0 and A[j] > key do
      A[j+1] = A[j]            ← Shift right
      j = j - 1
    A[j+1] = key               ← Insert
  return A`,
    code: {
      cpp: `void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`,
      java: `void insertionSort(int[] arr) {
    int n = arr.length;
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`,
      javascript: `function insertionSort(arr) {
    for (let i = 1; i < arr.length; i++) {
        let key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
    return arr;
}`
    }
  },
  merge: {
    name: "Merge Sort",
    definition: "Merge Sort is a divide-and-conquer algorithm that divides the array into halves, recursively sorts each half, and then merges them back together in sorted order.",
    workingPrinciple: "The algorithm recursively divides the array into two halves until single elements remain, then merges adjacent sub-arrays in sorted order, building up the complete sorted array.",
    advantages: [
      "Guaranteed O(n log n) performance",
      "Stable sorting algorithm",
      "Predictable performance",
      "Well-suited for linked lists",
      "Parallelizable"
    ],
    disadvantages: [
      "O(n) extra space required",
      "Not in-place",
      "Slower for small arrays than insertion sort",
      "More complex implementation"
    ],
    timeComplexity: { best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)" },
    spaceComplexity: "O(n)",
    realWorldApplications: [
      "External sorting (large files)",
      "Linked list sorting",
      "Inversion count problems",
      "TimSort (Python, Java default sort)"
    ],
    pseudocode: `procedure mergeSort(A, left, right)
  if left < right then
    mid = (left + right) / 2
    mergeSort(A, left, mid)      ← Sort left
    mergeSort(A, mid+1, right)   ← Sort right
    merge(A, left, mid, right)   ← Merge halves

procedure merge(A, left, mid, right)
  create temp arrays L and R
  copy A[left..mid] to L
  copy A[mid+1..right] to R
  merge L and R back into A`,
    code: {
      cpp: `void merge(int arr[], int l, int m, int r) {
    vector<int> temp;
    int i = l, j = m + 1;
    while (i <= m && j <= r) {
        if (arr[i] <= arr[j]) temp.push_back(arr[i++]);
        else temp.push_back(arr[j++]);
    }
    while (i <= m) temp.push_back(arr[i++]);
    while (j <= r) temp.push_back(arr[j++]);
    for (int i = l; i <= r; i++)
        arr[i] = temp[i - l];
}

void mergeSort(int arr[], int l, int r) {
    if (l < r) {
        int m = l + (r - l) / 2;
        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);
        merge(arr, l, m, r);
    }
}`,
      java: `void merge(int[] arr, int l, int m, int r) {
    int[] left = Arrays.copyOfRange(arr, l, m + 1);
    int[] right = Arrays.copyOfRange(arr, m + 1, r + 1);
    int i = 0, j = 0, k = l;
    while (i < left.length && j < right.length)
        arr[k++] = (left[i] <= right[j]) 
            ? left[i++] : right[j++];
    while (i < left.length) arr[k++] = left[i++];
    while (j < right.length) arr[k++] = right[j++];
}

void mergeSort(int[] arr, int l, int r) {
    if (l < r) {
        int m = l + (r - l) / 2;
        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);
        merge(arr, l, m, r);
    }
}`,
      javascript: `function mergeSort(arr) {
    if (arr.length <= 1) return arr;
    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));
    return merge(left, right);
}

function merge(left, right) {
    const result = [];
    let i = 0, j = 0;
    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) result.push(left[i++]);
        else result.push(right[j++]);
    }
    return [...result, ...left.slice(i), ...right.slice(j)];
}`
    }
  },
  quick: {
    name: "Quick Sort",
    definition: "Quick Sort is a highly efficient divide-and-conquer sorting algorithm that picks a 'pivot' element and partitions the array around it, placing smaller elements before and larger elements after the pivot.",
    workingPrinciple: "Choose a pivot element, partition the array so elements less than pivot go left and greater go right. Recursively apply to sub-arrays. The pivot ends up in its final sorted position after each partition.",
    advantages: [
      "Very fast in practice - O(n log n) average",
      "In-place sorting",
      "Cache-friendly",
      "Tail-recursive optimization possible",
      "Low overhead"
    ],
    disadvantages: [
      "O(n²) worst case with bad pivots",
      "Not stable",
      "Not adaptive",
      "Recursive - stack overflow risk"
    ],
    timeComplexity: { best: "O(n log n)", average: "O(n log n)", worst: "O(n²)" },
    spaceComplexity: "O(log n)",
    realWorldApplications: [
      "General-purpose sorting",
      "C standard library qsort()",
      "Database query optimization",
      "Competitive programming"
    ],
    pseudocode: `procedure quickSort(A, low, high)
  if low < high then
    pi = partition(A, low, high)
    quickSort(A, low, pi - 1)   ← Sort left
    quickSort(A, pi + 1, high)  ← Sort right

procedure partition(A, low, high)
  pivot = A[high]                ← Choose pivot
  i = low - 1
  for j = low to high-1 do
    if A[j] < pivot then
      i = i + 1
      swap(A[i], A[j])          ← Smaller to left
  swap(A[i+1], A[high])         ← Place pivot
  return i + 1`,
    code: {
      cpp: `int partition(int arr[], int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            swap(arr[i], arr[j]);
        }
    }
    swap(arr[i + 1], arr[high]);
    return i + 1;
}

void quickSort(int arr[], int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}`,
      java: `int partition(int[] arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            int temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }
    int temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;
    return i + 1;
}

void quickSort(int[] arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}`,
      javascript: `function quickSort(arr, low = 0, high = arr.length - 1) {
    if (low < high) {
        const pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
    return arr;
}

function partition(arr, low, high) {
    const pivot = arr[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    }
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    return i + 1;
}`
    }
  }
};

// ========================================
// SEARCHING ALGORITHMS DATA
// ========================================

export const searchingAlgorithms: Record<string, AlgorithmInfo> = {
  linear: {
    name: "Linear Search",
    definition: "Linear Search sequentially checks each element of the list until the target is found or the list ends.",
    workingPrinciple: "Start from the first element and compare each element with the target. If a match is found, return the index. If the end is reached without a match, the element is not present.",
    advantages: [
      "Simple to implement",
      "Works on unsorted arrays",
      "No preprocessing required",
      "Works on any data structure"
    ],
    disadvantages: [
      "O(n) time complexity",
      "Inefficient for large datasets",
      "Not suitable for sorted data (use binary search instead)"
    ],
    timeComplexity: { best: "O(1)", average: "O(n)", worst: "O(n)" },
    spaceComplexity: "O(1)",
    realWorldApplications: [
      "Small unsorted datasets",
      "Finding first occurrence",
      "Unstructured data search",
      "Simple database queries"
    ],
    pseudocode: `procedure linearSearch(A, target)
  for i = 0 to length(A)-1 do
    if A[i] == target then    ← Compare
      return i                ← Found!
  return -1                   ← Not found`,
    code: {
      cpp: `int linearSearch(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target)
            return i;
    }
    return -1;
}`,
      java: `int linearSearch(int[] arr, int target) {
    for (int i = 0; i < arr.length; i++) {
        if (arr[i] == target)
            return i;
    }
    return -1;
}`,
      javascript: `function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target)
            return i;
    }
    return -1;
}`
    }
  },
  binary: {
    name: "Binary Search",
    definition: "Binary Search is an efficient algorithm that finds a target value in a sorted array by repeatedly dividing the search interval in half.",
    workingPrinciple: "Compare the target with the middle element. If they match, return the position. If the target is less, search the left half. If greater, search the right half. Repeat until found or interval is empty.",
    advantages: [
      "O(log n) time complexity",
      "Very efficient for large sorted datasets",
      "Consistent performance",
      "Can be applied to any sorted sequence"
    ],
    disadvantages: [
      "Requires sorted array",
      "Not efficient for small datasets",
      "Requires random access (arrays)",
      "Sorting overhead if data changes frequently"
    ],
    timeComplexity: { best: "O(1)", average: "O(log n)", worst: "O(log n)" },
    spaceComplexity: "O(1)",
    realWorldApplications: [
      "Dictionary/phonebook lookup",
      "Database indexing (B-trees)",
      "Version control (git bisect)",
      "Finding boundaries in sorted data"
    ],
    pseudocode: `procedure binarySearch(A, target)
  low = 0, high = length(A)-1
  while low <= high do
    mid = (low + high) / 2
    if A[mid] == target then    ← Found!
      return mid
    else if A[mid] < target then
      low = mid + 1             ← Search right
    else
      high = mid - 1            ← Search left
  return -1                     ← Not found`,
    code: {
      cpp: `int binarySearch(int arr[], int n, int target) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        else if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
      java: `int binarySearch(int[] arr, int target) {
    int low = 0, high = arr.length - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        else if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
      javascript: `function binarySearch(arr, target) {
    let low = 0, high = arr.length - 1;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        if (arr[mid] === target) return mid;
        else if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`
    }
  }
};

// ========================================
// PATHFINDING ALGORITHMS DATA
// ========================================

export const pathfindingAlgorithms: Record<string, AlgorithmInfo> = {
  bfs: {
    name: "BFS (Breadth-First Search)",
    definition: "BFS explores all neighbor nodes at the present depth level before moving to nodes at the next depth level. It guarantees the shortest path in unweighted graphs.",
    workingPrinciple: "Start from the source node, explore all adjacent nodes first (using a queue), then move to the next level. This layer-by-layer exploration ensures the shortest path is found first.",
    advantages: [
      "Finds shortest path in unweighted graphs",
      "Complete - always finds solution if exists",
      "Level-order traversal",
      "Good for finding nearby nodes"
    ],
    disadvantages: [
      "High memory usage - O(V)",
      "Slow for deep solutions",
      "Not suitable for weighted graphs",
      "Explores many unnecessary nodes"
    ],
    timeComplexity: { best: "O(1)", average: "O(V + E)", worst: "O(V + E)" },
    spaceComplexity: "O(V)",
    realWorldApplications: [
      "GPS navigation (shortest path)",
      "Social network friend suggestions",
      "Web crawlers",
      "Peer-to-peer networks"
    ],
    pseudocode: `procedure BFS(graph, start, end)
  queue = [start]
  visited = {start}
  while queue is not empty do
    node = queue.dequeue()
    if node == end then return path
    for each neighbor of node do
      if neighbor not in visited then
        visited.add(neighbor)
        queue.enqueue(neighbor)`,
    code: {
      cpp: `void bfs(vector<vector<int>>& graph, int start) {
    queue<int> q;
    vector<bool> visited(graph.size(), false);
    q.push(start);
    visited[start] = true;
    while (!q.empty()) {
        int node = q.front(); q.pop();
        for (int neighbor : graph[node]) {
            if (!visited[neighbor]) {
                visited[neighbor] = true;
                q.push(neighbor);
            }
        }
    }
}`,
      java: `void bfs(List<List<Integer>> graph, int start) {
    Queue<Integer> queue = new LinkedList<>();
    boolean[] visited = new boolean[graph.size()];
    queue.add(start);
    visited[start] = true;
    while (!queue.isEmpty()) {
        int node = queue.poll();
        for (int neighbor : graph.get(node)) {
            if (!visited[neighbor]) {
                visited[neighbor] = true;
                queue.add(neighbor);
            }
        }
    }
}`,
      javascript: `function bfs(graph, start) {
    const queue = [start];
    const visited = new Set([start]);
    while (queue.length > 0) {
        const node = queue.shift();
        for (const neighbor of graph[node]) {
            if (!visited.has(neighbor)) {
                visited.add(neighbor);
                queue.push(neighbor);
            }
        }
    }
}`
    }
  },
  dfs: {
    name: "DFS (Depth-First Search)",
    definition: "DFS explores as far as possible along each branch before backtracking. It uses a stack (or recursion) to keep track of nodes to visit.",
    workingPrinciple: "Start from the source, go as deep as possible in one direction before backtracking. Uses a stack to remember which nodes to visit next. Does NOT guarantee shortest path.",
    advantages: [
      "Low memory usage compared to BFS",
      "Can find path in deep graphs efficiently",
      "Simple recursive implementation",
      "Good for topological sorting"
    ],
    disadvantages: [
      "Does NOT find shortest path",
      "Can get stuck in infinite loops",
      "May explore unnecessary branches",
      "Not complete for infinite graphs"
    ],
    timeComplexity: { best: "O(1)", average: "O(V + E)", worst: "O(V + E)" },
    spaceComplexity: "O(V)",
    realWorldApplications: [
      "Maze solving",
      "Topological sorting",
      "Cycle detection",
      "Puzzle solving (Sudoku, N-Queens)"
    ],
    pseudocode: `procedure DFS(graph, start, end)
  stack = [start]
  visited = {start}
  while stack is not empty do
    node = stack.pop()
    if node == end then return path
    for each neighbor of node do
      if neighbor not in visited then
        visited.add(neighbor)
        stack.push(neighbor)`,
    code: {
      cpp: `void dfs(vector<vector<int>>& graph, int start) {
    stack<int> s;
    vector<bool> visited(graph.size(), false);
    s.push(start);
    while (!s.empty()) {
        int node = s.top(); s.pop();
        if (visited[node]) continue;
        visited[node] = true;
        for (int neighbor : graph[node]) {
            if (!visited[neighbor])
                s.push(neighbor);
        }
    }
}`,
      java: `void dfs(List<List<Integer>> graph, int start) {
    Stack<Integer> stack = new Stack<>();
    boolean[] visited = new boolean[graph.size()];
    stack.push(start);
    while (!stack.isEmpty()) {
        int node = stack.pop();
        if (visited[node]) continue;
        visited[node] = true;
        for (int neighbor : graph.get(node)) {
            if (!visited[neighbor])
                stack.push(neighbor);
        }
    }
}`,
      javascript: `function dfs(graph, start) {
    const stack = [start];
    const visited = new Set();
    while (stack.length > 0) {
        const node = stack.pop();
        if (visited.has(node)) continue;
        visited.add(node);
        for (const neighbor of graph[node]) {
            if (!visited.has(neighbor))
                stack.push(neighbor);
        }
    }
}`
    }
  },
  dijkstra: {
    name: "Dijkstra's Algorithm",
    definition: "Dijkstra's algorithm finds the shortest path between nodes in a weighted graph. It uses a greedy approach, always selecting the unvisited node with the smallest known distance.",
    workingPrinciple: "Maintain a distance table initialized to infinity for all nodes except the source (0). Use a priority queue to always process the closest unvisited node, updating distances to its neighbors if a shorter path is found.",
    advantages: [
      "Finds shortest path in weighted graphs",
      "Optimal and complete",
      "Works with non-negative weights",
      "Efficient with priority queue - O((V+E) log V)"
    ],
    disadvantages: [
      "Cannot handle negative edge weights",
      "Higher memory usage than DFS",
      "Slower than BFS for unweighted graphs",
      "Greedy approach may explore many nodes"
    ],
    timeComplexity: { best: "O(V + E)", average: "O((V+E) log V)", worst: "O(V²)" },
    spaceComplexity: "O(V)",
    realWorldApplications: [
      "GPS navigation systems",
      "Network routing protocols (OSPF)",
      "Airline route optimization",
      "Robot path planning"
    ],
    pseudocode: `procedure Dijkstra(graph, source)
  dist[source] = 0
  for all other vertices v:
    dist[v] = infinity
  priorityQueue.add(source, 0)
  while priorityQueue is not empty do
    u = priorityQueue.extractMin()
    for each neighbor v of u do
      alt = dist[u] + weight(u, v)
      if alt < dist[v] then
        dist[v] = alt
        prev[v] = u
        priorityQueue.update(v, alt)`,
    code: {
      cpp: `void dijkstra(vector<vector<pair<int,int>>>& graph, int src) {
    int V = graph.size();
    vector<int> dist(V, INT_MAX);
    priority_queue<pair<int,int>, vector<pair<int,int>>,
                   greater<>> pq;
    dist[src] = 0;
    pq.push({0, src});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : graph[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }
}`,
      java: `void dijkstra(List<List<int[]>> graph, int src) {
    int V = graph.size();
    int[] dist = new int[V];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[src] = 0;
    PriorityQueue<int[]> pq = new PriorityQueue<>(
        (a, b) -> a[1] - b[1]);
    pq.add(new int[]{src, 0});
    while (!pq.isEmpty()) {
        int[] curr = pq.poll();
        int u = curr[0];
        if (curr[1] > dist[u]) continue;
        for (int[] edge : graph.get(u)) {
            int v = edge[0], w = edge[1];
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.add(new int[]{v, dist[v]});
            }
        }
    }
}`,
      javascript: `function dijkstra(graph, src) {
    const dist = new Array(graph.length).fill(Infinity);
    dist[src] = 0;
    const pq = [[0, src]]; // [distance, node]
    const visited = new Set();
    while (pq.length > 0) {
        pq.sort((a, b) => a[0] - b[0]);
        const [d, u] = pq.shift();
        if (visited.has(u)) continue;
        visited.add(u);
        for (const [v, w] of graph[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push([dist[v], v]);
            }
        }
    }
    return dist;
}`
    }
  }
};

// ========================================
// RECURSION ALGORITHMS DATA
// ========================================

export const recursionAlgorithms: Record<string, AlgorithmInfo> = {
  factorial: {
    name: "Factorial",
    definition: "Factorial of n (n!) is the product of all positive integers less than or equal to n. It's a classic example of recursion where the problem is broken down into smaller sub-problems.",
    workingPrinciple: "Base case: 0! = 1. Recursive case: n! = n × (n-1)!. Each call reduces n by 1 until reaching the base case, then results multiply back up the call stack.",
    advantages: [
      "Clean and elegant code",
      "Direct mathematical definition",
      "Easy to understand recursion concept"
    ],
    disadvantages: [
      "Stack overflow for large n",
      "Redundant for simple multiplication",
      "Iterative version is more efficient"
    ],
    timeComplexity: { best: "O(n)", average: "O(n)", worst: "O(n)" },
    spaceComplexity: "O(n) - call stack",
    realWorldApplications: [
      "Combinatorics and probability",
      "Permutations and combinations",
      "Taylor series computation",
      "Statistical calculations"
    ],
    pseudocode: `procedure factorial(n)
  if n <= 1 then return 1   ← Base case
  return n * factorial(n-1) ← Recursive call`,
    code: {
      cpp: `int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}`,
      java: `int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}`,
      javascript: `function factorial(n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}`
    }
  },
  fibonacci: {
    name: "Fibonacci",
    definition: "The Fibonacci sequence is where each number is the sum of the two preceding numbers: 0, 1, 1, 2, 3, 5, 8, 13... It demonstrates tree recursion with overlapping sub-problems.",
    workingPrinciple: "Base cases: F(0) = 0, F(1) = 1. Recursive case: F(n) = F(n-1) + F(n-2). Each call branches into two sub-calls, creating a binary tree of recursive calls.",
    advantages: [
      "Demonstrates tree recursion clearly",
      "Shows need for memoization/DP",
      "Simple recursive definition"
    ],
    disadvantages: [
      "Exponential time without memoization",
      "Many redundant calculations",
      "Stack overflow for moderate n"
    ],
    timeComplexity: { best: "O(2ⁿ)", average: "O(2ⁿ)", worst: "O(2ⁿ)" },
    spaceComplexity: "O(n) - call stack depth",
    realWorldApplications: [
      "Golden ratio in nature",
      "Financial market analysis",
      "Data structure design (Fibonacci heaps)",
      "Algorithm analysis"
    ],
    pseudocode: `procedure fibonacci(n)
  if n <= 0 then return 0    ← Base case 1
  if n == 1 then return 1    ← Base case 2
  return fibonacci(n-1)      ← Recursive
       + fibonacci(n-2)      ← calls`,
    code: {
      cpp: `int fibonacci(int n) {
    if (n <= 0) return 0;
    if (n == 1) return 1;
    return fibonacci(n - 1) + fibonacci(n - 2);
}`,
      java: `int fibonacci(int n) {
    if (n <= 0) return 0;
    if (n == 1) return 1;
    return fibonacci(n - 1) + fibonacci(n - 2);
}`,
      javascript: `function fibonacci(n) {
    if (n <= 0) return 0;
    if (n === 1) return 1;
    return fibonacci(n - 1) + fibonacci(n - 2);
}`
    }
  },
  hanoi: {
    name: "Tower of Hanoi",
    definition: "Tower of Hanoi is a mathematical puzzle with three pegs and n discs of different sizes. The goal is to move all discs from the source peg to the target peg, moving only one disc at a time and never placing a larger disc on a smaller one.",
    workingPrinciple: "To move n discs from source to target: 1) Move n-1 discs from source to auxiliary (recursion), 2) Move the largest disc from source to target, 3) Move n-1 discs from auxiliary to target (recursion).",
    advantages: [
      "Classic recursion demonstration",
      "Elegant solution to complex problem",
      "Shows power of divide and conquer"
    ],
    disadvantages: [
      "Exponential time complexity O(2ⁿ - 1)",
      "Not practical for large n",
      "Deep recursion for many discs"
    ],
    timeComplexity: { best: "O(2ⁿ)", average: "O(2ⁿ)", worst: "O(2ⁿ)" },
    spaceComplexity: "O(n) - call stack",
    realWorldApplications: [
      "Backup rotation schemes",
      "Recursion teaching",
      "Gray code generation",
      "Puzzle-solving algorithms"
    ],
    pseudocode: `procedure hanoi(n, source, target, auxiliary)
  if n == 1 then
    move disc 1 from source to target
    return
  hanoi(n-1, source, auxiliary, target)
  move disc n from source to target
  hanoi(n-1, auxiliary, target, source)`,
    code: {
      cpp: `void hanoi(int n, char from, char to, char aux) {
    if (n == 1) {
        cout << "Move disc 1 from " << from 
             << " to " << to << endl;
        return;
    }
    hanoi(n - 1, from, aux, to);
    cout << "Move disc " << n << " from " 
         << from << " to " << to << endl;
    hanoi(n - 1, aux, to, from);
}`,
      java: `void hanoi(int n, char from, char to, char aux) {
    if (n == 1) {
        System.out.println("Move disc 1 from " 
            + from + " to " + to);
        return;
    }
    hanoi(n - 1, from, aux, to);
    System.out.println("Move disc " + n 
        + " from " + from + " to " + to);
    hanoi(n - 1, aux, to, from);
}`,
      javascript: `function hanoi(n, from, to, aux) {
    if (n === 1) {
        console.log(\`Move disc 1: \${from} → \${to}\`);
        return;
    }
    hanoi(n - 1, from, aux, to);
    console.log(\`Move disc \${n}: \${from} → \${to}\`);
    hanoi(n - 1, aux, to, from);
}`
    }
  }
};

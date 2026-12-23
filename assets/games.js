// Real menus and challenges from the Be Good games:
// https://github.com/ethndotcom/I-clicked-some-keys/tree/main/Games
window.GAMES = {
  "python": {
    "tab": "Python",
    "banner": [
      "PYTHON BE GOOD",
      "Technical Python Coding Practice"
    ],
    "status": "Score: 0 | Games Played: 0 | Difficulty: easy",
    "ask": "Choose your technical challenge:",
    "items": [
      {
        "name": "List Comprehension Mastery",
        "title": "NESTED LIST FLATTENING",
        "text": "Write a list comprehension that flattens a nested list structure.\n\nGiven: nested_list = [[1, 2], [3, 4, 5], [6]]\nGoal: Create a flat list [1, 2, 3, 4, 5, 6]\n\nRequirements:\n- Must use list comprehension\n- Should work for any nested list structure (one level deep)\n- Your code should handle the variable 'nested_list'",
        "hints": [
          "Think about iterating through each sublist, then through each item",
          "Use nested for loops in your comprehension: [item for sublist in ... for item in ...]",
          "The syntax is: [item for sublist in nested_list for item in sublist]"
        ],
        "solution": "[item for sublist in nested_list for item in sublist]"
      },
      {
        "name": "Dictionary & Data Manipulation",
        "title": "DICTIONARY INVERSION WITH GROUPING",
        "text": "Write code to invert a dictionary where values become keys and keys become values.\nHandle cases where multiple keys have the same value by grouping them.\n\nGiven: data = {'a': 1, 'b': 2, 'c': 1, 'd': 3, 'e': 2}\nGoal: {1: ['a', 'c'], 2: ['b', 'e'], 3: ['d']}\n\nRequirements:\n- Invert key-value pairs\n- Group original keys that had the same value\n- Values should be lists of keys\n- Use dictionary comprehension or combination of dict operations",
        "hints": [
          "You need to group keys by their values first",
          "Consider using a loop to build groups, or use dict comprehension with a helper",
          "One approach: {v: [k for k, val in data.items() if val == v] for v in set(data.values())}"
        ],
        "solution": "{v: [k for k, val in data.items() if val == v] for v in set(data.values())}"
      },
      {
        "name": "String Processing & Regex",
        "title": "ADVANCED STRING PARSING",
        "text": "Parse and extract information from a formatted string.\n\nGiven: log_entry = \"2024-01-15 14:30:22 ERROR user_id=12345 action=login message='Invalid password attempt'\"\nGoal: Extract into dictionary: {\n    'timestamp': '2024-01-15 14:30:22',\n    'level': 'ERROR',\n    'user_id': '12345',\n    'action': 'login',\n    'message': 'Invalid password attempt'\n}\n\nRequirements:\n- Parse the log entry string\n- Extract all key-value pairs\n- Handle quoted values correctly\n- Return as a dictionary",
        "hints": [
          "Split the string into parts and process each part",
          "Use string methods like split(), strip(), and slice notation",
          "For quoted values, you'll need to handle the quotes specially"
        ],
        "solution": "{'timestamp': log_entry[:19], 'level': log_entry.split()[2], 'user_id': log_entry.split('user_id=')[1].split()[0], 'action': log_entry.split('action=')[1].split()[0], 'message': log_entry.split(\"message='\")[1].rstrip(\"'\")}"
      },
      {
        "name": "Function Implementation",
        "title": "RECURSIVE FUNCTION IMPLEMENTATION",
        "text": "Implement a recursive function to calculate the nth Fibonacci number.\n\nFunction signature: fibonacci(n)\n\nRequirements:\n- Must use recursion (not loops)\n- Handle base cases: fibonacci(0) = 0, fibonacci(1) = 1\n- For n > 1: fibonacci(n) = fibonacci(n-1) + fibonacci(n-2)\n- Should work for reasonable values of n\n\nTest cases will verify correctness for multiple inputs.",
        "hints": [
          "Define base cases first: if n == 0 return 0, if n == 1 return 1",
          "For other cases, return the sum of the two previous fibonacci numbers",
          "def fibonacci(n): return 0 if n == 0 else 1 if n == 1 else fibonacci(n-1) + fibonacci(n-2)"
        ],
        "solution": "def fibonacci(n):\n    if n == 0:\n        return 0\n    elif n == 1:\n        return 1\n    else:\n        return fibonacci(n-1) + fibonacci(n-2)"
      },
      {
        "name": "Algorithm & Logic Challenges",
        "title": "ALGORITHM: TWO SUM PROBLEM",
        "text": "Implement a function that finds two numbers in a list that add up to a target sum.\n\nFunction signature: two_sum(nums, target)\n\nRequirements:\n- Return indices of the two numbers that add up to target\n- You may assume exactly one solution exists\n- Don't use the same element twice\n- Example: two_sum([2, 7, 11, 15], 9) → [0, 1] (because nums[0] + nums[1] = 2 + 7 = 9)\n\nOptimize for time complexity if possible.",
        "hints": [
          "Try the brute force approach first: nested loops checking all pairs",
          "For each number, check if (target - number) exists in the remaining list",
          "Use enumerate() to get both index and value"
        ],
        "solution": "def two_sum(nums, target):\n    for i in range(len(nums)):\n        for j in range(i+1, len(nums)):\n            if nums[i] + nums[j] == target:\n                return [i, j]"
      },
      {
        "name": "Bug Detection & Fixing",
        "title": "DEBUG: BROKEN SORTING FUNCTION",
        "text": "Fix this broken bubble sort implementation:\n\ndef bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        for j in range(0, n-i):\n            if arr[j] > arr[j+1]:\n                arr[j], arr[j+1] = arr[j+1], arr[j]\n    return arr\n\nThe function should sort a list in ascending order but has a bug.\nFigure out what's wrong and provide the corrected version.\n\nRequirements:\n- Fix the bug(s) in the code\n- Function should sort [64, 34, 25, 12, 22, 11, 90] correctly\n- Must still be bubble sort algorithm",
        "hints": [
          "Look at the range in the inner loop - what happens when j reaches n-i?",
          "The inner loop goes one step too far and causes index out of bounds",
          "Change range(0, n-i) to range(0, n-i-1)"
        ],
        "solution": "def bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        for j in range(0, n-i-1):\n            if arr[j] > arr[j+1]:\n                arr[j], arr[j+1] = arr[j+1], arr[j]\n    return arr"
      },
      {
        "name": "Data Structure Operations",
        "title": "IMPLEMENT A STACK CLASS",
        "text": "Implement a Stack class with the following methods:\n\n- push(item): Add item to top of stack\n- pop(): Remove and return top item (return None if empty)\n- peek(): Return top item without removing (return None if empty)\n- is_empty(): Return True if stack is empty\n- size(): Return number of items in stack\n\nRequirements:\n- Use a list internally to store items\n- Handle edge cases (popping from empty stack)\n- All methods should work correctly\n\nYour class will be tested with various operations.",
        "hints": [
          "Use self.items = [] to store the stack data",
          "push() should append to the list, pop() should remove from end",
          "Use len() for size and check if list is empty"
        ],
        "solution": "class Stack:\n    def __init__(self):\n        self.items = []\n    \n    def push(self, item):\n        self.items.append(item)\n    \n    def pop(self):\n        return self.items.pop() if self.items else None\n    \n    def peek(self):\n        return self.items[-1] if self.items else None\n    \n    def is_empty(self):\n        return len(self.items) == 0\n    \n    def size(self):\n        return len(self.items)"
      }
    ]
  },
  "java": {
    "tab": "Java",
    "banner": [
      "JAVA BE GOOD - TECH",
      "Write Real Code, Master",
      "Object-Oriented Programming"
    ],
    "status": "Score: 0 | Games: 0 | Hints Used: 0 | Difficulty: easy",
    "ask": "Choose your coding challenge:",
    "items": [
      {
        "name": "Class Implementation Challenges",
        "title": "Implement a Thread-Safe Singleton Pattern",
        "text": "Create a thread-safe Singleton class called 'DatabaseManager' with the following requirements:\n1. Private constructor\n2. Static method getInstance() that returns the single instance\n3. Thread-safe implementation (use synchronized or other concurrency techniques)\n4. Private static instance variable\n5. A method connect() that prints \"Database connected\"\n\nYour class should handle concurrent access properly and ensure only one instance exists.",
        "hints": [
          "Use a private static variable to hold the instance",
          "Make getInstance() synchronized or use double-checked locking",
          "Remember to make the constructor private",
          "Consider using 'volatile' keyword for the instance variable",
          "Double-checked locking pattern: check null, sync, check null again"
        ]
      },
      {
        "name": "Collection Operations & Data Structures",
        "title": "Custom HashMap Implementation with Collision Handling",
        "text": "Implement a simplified HashMap class 'MyHashMap<K,V>' with:\n1. Internal array of Entry<K,V> objects (use separate chaining for collisions)\n2. Static nested class Entry<K,V> with key, value, and next fields\n3. Methods: put(K key, V value), get(K key), remove(K key), size()\n4. Proper hashCode() calculation and collision handling via linked lists\n5. Initial capacity of 16, resize when load factor > 0.75\n\nFocus on handling hash collisions and maintaining O(1) average time complexity.",
        "hints": [
          "Use array of Entry<K,V>[], not List",
          "Calculate index with: hash(key) % array.length",
          "Handle collisions by chaining entries in linked list",
          "Entry class needs: K key, V value, Entry<K,V> next",
          "For put(): find bucket, traverse chain, update or add new entry"
        ]
      },
      {
        "name": "Exception Handling & Error Management",
        "title": "Custom Exception Hierarchy with Recovery Strategies",
        "text": "Create a robust exception handling system for a file processing application:\n1. Abstract class 'ProcessingException' extends Exception\n2. Subclasses: 'FileNotFoundException', 'CorruptedFileException', 'ProcessingTimeoutException'\n3. Class 'FileProcessor' with method processFile(String filename) that:\n   - Throws appropriate exceptions based on conditions\n   - Implements retry logic with exponential backoff\n   - Has recovery strategies for each exception type\n4. Method should attempt up to 3 retries with increasing delay\n5. Include proper exception chaining and detailed error messages\n\nDemonstrate comprehensive error handling with recovery mechanisms.",
        "hints": [
          "Use 'throw new ExceptionType(message, cause)' for exception chaining",
          "Implement retry with: for(int attempt = 0; attempt < maxRetries; attempt++)",
          "Use Thread.sleep(delay * (2 ^ attempt)) for exponential backoff",
          "Catch specific exceptions and handle each differently",
          "Always include the original exception as the cause in chains"
        ]
      },
      {
        "name": "Inheritance & Polymorphism Deep Dive",
        "title": "Abstract Factory Pattern with Multiple Product Families",
        "text": "Implement a complete Abstract Factory pattern for UI components:\n1. Abstract class 'UIComponent' with abstract method render()\n2. Abstract class 'UIFactory' with abstract methods: createButton(), createTextField()\n3. Concrete classes: 'WindowsButton', 'MacButton', 'WindowsTextField', 'MacTextField'\n4. Concrete factories: 'WindowsUIFactory', 'MacUIFactory'\n5. Class 'Application' that uses factory to create UI without knowing specific types\n6. Demonstrate polymorphic behavior with different factory implementations\n\nShow how abstract factory enables creating families of related objects.",
        "hints": [
          "UIComponent is base class for all UI elements",
          "Each concrete component (WindowsButton, etc.) extends UIComponent",
          "Factory methods return UIComponent types, not concrete types",
          "Application class should work with abstract factory and components",
          "Use polymorphism: UIComponent component = factory.createButton()"
        ]
      },
      {
        "name": "Interface & Abstract Class Architecture",
        "title": "Strategy Pattern with Functional Interfaces",
        "text": "Implement Strategy pattern using modern Java features:\n1. Functional interface 'PaymentStrategy' with method processPayment(double amount)\n2. Class 'PaymentProcessor' that accepts PaymentStrategy in constructor\n3. Method processOrder(double amount) that delegates to strategy\n4. Implement strategies as lambda expressions for: CreditCard, PayPal, BankTransfer\n5. Create static factory methods in PaymentStrategy interface for each type\n6. Demonstrate usage with method references and lambda expressions\n\nCombine traditional pattern with functional programming concepts.",
        "hints": [
          "Use @FunctionalInterface annotation for PaymentStrategy",
          "PaymentStrategy has single abstract method: void processPayment(double amount)",
          "Static factory methods: static PaymentStrategy creditCard(), paypal(), etc.",
          "Return lambdas from factory methods: () -> { /* implementation */ }",
          "PaymentProcessor stores strategy and delegates calls to it"
        ]
      },
      {
        "name": "Generic Programming & Type Safety",
        "title": "Generic Repository with Type-Safe Specifications",
        "text": "Create an advanced generic repository with specifications:\n1. Interface 'Specification<T>' with method isSatisfiedBy(T entity)\n2. Class 'GenericRepository<T, ID>' with methods:\n   - save(T entity), findById(ID id), findAll(Specification<T> spec)\n   - findFirst(Specification<T> spec), count(Specification<T> spec)\n3. Implement specifications as lambda expressions or classes\n4. Generic method <R> List<R> findAndTransform(Specification<T> spec, Function<T, R> mapper)\n5. Demonstrate with concrete entity class and various specifications\n6. Use bounded wildcards appropriately: ? extends, ? super\n\nShow advanced generic concepts with real-world repository pattern.",
        "hints": [
          "Specification<T> is functional interface with boolean isSatisfiedBy(T entity)",
          "Use Function<T, R> for transformation in findAndTransform method",
          "Bounded wildcards: ? extends T for reading, ? super T for writing",
          "Stream API works well with specifications: stream().filter(spec::isSatisfiedBy)",
          "Generic method syntax: <R> ReturnType methodName(...)"
        ]
      },
      {
        "name": "Lambda & Stream API Mastery",
        "title": "Custom Collector Implementation for Advanced Grouping",
        "text": "Implement a custom Collector for advanced data processing:\n1. Create Collector<Person, ?, Map<String, PersonStatistics>> using Collector.of()\n2. PersonStatistics class with: count, averageAge, totalSalary, oldestPerson\n3. Group persons by department and calculate comprehensive statistics\n4. Implement all Collector methods: supplier(), accumulator(), combiner(), finisher()\n5. Use parallel processing capabilities - ensure thread safety\n6. Demonstrate with stream of Person objects and parallel processing\n\nShow deep understanding of Collector internals and parallel stream processing.",
        "hints": [
          "Collector.of() takes: supplier, accumulator, combiner, finisher, characteristics",
          "Supplier creates new Map<String, PersonStatistics>",
          "Accumulator updates statistics for each person",
          "Combiner merges two maps from parallel processing",
          "Use Collector.Characteristics.CONCURRENT for thread safety"
        ]
      },
      {
        "name": "Design Pattern Implementation",
        "title": "Command Pattern with Undo/Redo and Macro Commands",
        "text": "Implement comprehensive Command pattern with advanced features:\n1. Interface 'Command' with methods: execute(), undo(), getDescription()\n2. Abstract class 'UndoableCommand' implements Command with undo support\n3. Commands: 'CreateFileCommand', 'DeleteFileCommand', 'EditFileCommand'\n4. Class 'MacroCommand' that executes multiple commands as one unit\n5. Class 'CommandInvoker' with methods: execute(), undo(), redo(), createMacro()\n6. Maintain command history with undo/redo stack (use Deque)\n7. Implement command queuing and batch execution\n\nShow command pattern with full undo/redo capabilities and macro support.",
        "hints": [
          "Use Deque<Command> for undo stack and redo stack",
          "MacroCommand contains List<Command> and executes all in order",
          "For undo in MacroCommand, iterate commands in reverse order",
          "CommandInvoker maintains current position in command history",
          "Each command should store state needed for undo operation"
        ]
      },
      {
        "name": "Algorithm & Logic Challenges",
        "title": "Implement Binary Search Tree with Balancing",
        "text": "Create a self-balancing Binary Search Tree (AVL Tree):\n1. Class 'AVLNode<T>' with: data, left, right, height fields\n2. Class 'AVLTree<T extends Comparable<T>>' with insert/delete/search operations\n3. Methods: insert(T data), delete(T data), search(T data), getHeight()\n4. Implement rotations: rotateLeft(), rotateRight(), getBalance()\n5. Auto-balance after each insert/delete operation\n6. Method printInOrder() for tree traversal verification\n7. Include size() and isEmpty() methods\n\nDemonstrate understanding of tree algorithms and self-balancing.",
        "hints": [
          "Height of node = 1 + max(height(left), height(right))",
          "Balance factor = height(left) - height(right), should be -1, 0, or 1",
          "Left rotation: newRoot = node.right, node.right = newRoot.left, newRoot.left = node",
          "Rebalance when balance factor is < -1 or > 1",
          "Update heights after rotations"
        ]
      },
      {
        "name": "Bug Hunt & Code Refactoring",
        "title": "Memory Leak and Concurrency Bug Hunt",
        "text": "Fix all bugs in this event management system:\n\npublic class EventManager {\n    private static List<EventListener> listeners = new ArrayList<>();\n    private Map<String, Object> cache = new HashMap<>();\n\n    public void addListener(EventListener listener) {\n        listeners.add(listener);\n    }\n\n    public void removeListener(EventListener listener) {\n        // Bug: listeners list is never cleaned up\n        listeners.remove(listener);\n    }\n\n    public void processEvent(String event) {\n        for(EventListener listener : listeners) {\n            new Thread(() -> {\n                listener.onEvent(event);\n                cache.put(event, new LargeObject());\n            }).start();\n        }\n    }\n\n    public Object getCached(String key) {\n        return cache.get(key);\n    }\n}\n\nIdentify and fix: memory leaks, thread safety issues, resource management problems.",
        "hints": [
          "ArrayList is not thread-safe - use ConcurrentLinkedQueue or synchronize",
          "HashMap is not thread-safe - use ConcurrentHashMap",
          "Creating threads in loop is expensive - use ExecutorService",
          "Cache grows indefinitely - implement size limit or TTL",
          "No way to clean up listeners properly - use WeakReference"
        ]
      },
      {
        "name": "Advanced Java Features",
        "title": "Annotation Processing and Reflection Magic",
        "text": "Create a dependency injection framework using annotations and reflection:\n1. Annotations: @Injectable, @Inject, @Singleton\n2. Class 'DIContainer' that scans classes and creates instances\n3. Method register(Class<?> clazz) - registers class for injection\n4. Method <T> T getInstance(Class<T> clazz) - returns instance with dependencies injected\n5. Support constructor injection and field injection\n6. Handle circular dependencies detection\n7. Implement singleton lifecycle management\n\nBuild a mini-framework showing reflection and annotation processing.",
        "hints": [
          "Use @Retention(RetentionPolicy.RUNTIME) for annotations",
          "Class.getDeclaredConstructors() to find constructors",
          "Constructor.getParameterTypes() for dependency types",
          "Field.setAccessible(true) before setting private fields",
          "Map<Class<?>, Object> to store singleton instances"
        ]
      }
    ]
  },
  "c": {
    "tab": "C",
    "banner": [
      "C BE GOOD",
      "Technical C Programming",
      "Write Real Code!"
    ],
    "status": "Score: 0 | Games Played: 0 | Difficulty: easy",
    "ask": "Choose your technical challenge:",
    "items": [
      {
        "name": "Pointer Mastery",
        "title": "Swap two integers",
        "text": "Write a function that swaps two integers using pointers.\nFunction signature: void swap(int *a, int *b)\n\nRequirements:\n- Use pointer dereferencing to swap values\n- Function should modify the original variables",
        "hints": [
          "You need a temporary variable to hold one value during the swap",
          "Use *a to get the value that pointer a points to",
          "Pattern: temp = *a; *a = *b; *b = temp;"
        ],
        "solution": "void swap(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}"
      },
      {
        "name": "Array & Memory Operations",
        "title": "Allocate a 2D array",
        "text": "Write a function that dynamically allocates a 2D integer array.\nFunction signature: int** create_2d_array(int rows, int cols)\n\nRequirements:\n- Allocate memory for array of int* pointers\n- Allocate memory for each row\n- Return pointer to array of pointers\n- Handle allocation failures by returning NULL",
        "hints": [
          "First allocate array of int* pointers using malloc(rows * sizeof(int*))",
          "Then for each row, allocate memory for cols integers",
          "Always check if malloc returns NULL",
          "If any allocation fails, free previously allocated memory"
        ],
        "solution": "int** create_2d_array(int rows, int cols) {\n    int **arr = malloc(rows * sizeof(int*));\n    if (!arr) return NULL;\n    for (int i = 0; i < rows; i++) {\n        arr[i] = malloc(cols * sizeof(int));\n        if (!arr[i]) {\n            for (int j = 0; j < i; j++) free(arr[j]);\n            free(arr);\n            return NULL;\n        }\n    }\n    return arr;\n}"
      },
      {
        "name": "String Implementation",
        "title": "Write your own strlen",
        "text": "Implement your own strlen function.\nFunction signature: int my_strlen(const char *str)\n\nRequirements:\n- Count characters until null terminator\n- Do not use any standard library functions\n- Return the length of the string",
        "hints": [
          "Start with a counter at 0",
          "Loop until you find the null terminator ('\\0')",
          "Increment counter for each character",
          "You can use str[len] or *(str + len) to access characters"
        ],
        "solution": "int my_strlen(const char *str) {\n    int len = 0;\n    while (str[len] != '\\0') len++;\n    return len;\n}"
      },
      {
        "name": "Function & Callback Design",
        "title": "Map a function over an array",
        "text": "Implement a generic map function that applies a function to each element of an array.\nFunction signature: void map_array(int *arr, int size, int (*func)(int))\n\nRequirements:\n- Apply the function to each element in-place\n- The function pointer takes an int and returns an int\n- Modify the original array\n\nAlso implement a sample function: int double_value(int x) that doubles the input.",
        "hints": [
          "The function pointer syntax is: int (*func)(int)",
          "Call the function pointer like a normal function: func(arr[i])",
          "Loop through the array and apply the function to each element",
          "Store the result back in the same array position"
        ],
        "solution": "int double_value(int x) {\n    return x * 2;\n}\n\nvoid map_array(int *arr, int size, int (*func)(int)) {\n    for (int i = 0; i < size; i++) {\n        arr[i] = func(arr[i]);\n    }\n}"
      }
    ]
  }
};

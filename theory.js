window.nulltypeTheoryTopics = [
	{
		title: "Linux & the shell",
		category: "Systems",
		description: "Navigate files, run programs, and connect small command-line tools.",
		passage: [
			"LINUX AND THE SHELL",
			"Linux is an operating system. It manages files, running programs, users, and devices. The shell is a text interface for asking the system to do work.",
			"PATHS AND COMMANDS",
			"A path names a file or directory. An absolute path begins at /; a relative path starts from your current directory. Use pwd to see where you are, ls to list files, and cd to move between directories.",
			"TOOLS THAT WORK TOGETHER",
			"Commands are programs with arguments. A pipe sends one command's output into another command's input. Redirection sends output to a file. For example, grep can find matching lines and sort can order them.",
			"Permissions control who can read, change, or run a file. Read a command's help before using it, especially when it can delete or overwrite data."
		].join("\n\n")
	},
	{
		title: "Git & version control",
		category: "Workflow",
		description: "Record project history, develop on branches, and review changes before sharing.",
		passage: [
			"GIT AND VERSION CONTROL",
			"Git records a project's history as commits. A commit is a snapshot of selected changes with a message explaining the work. This makes it easier to compare versions and return to an earlier state.",
			"WORKING TREE AND STAGING",
			"Your working tree contains the files you are editing. The staging area holds the changes prepared for the next commit. Use git status to inspect both areas and git diff to review edits before you commit.",
			"BRANCHES AND MERGES",
			"A branch is a separate line of development. Create one to work on a feature without changing the main branch. A merge joins histories. If two changes conflict, edit the affected file, review the result, and commit the resolution.",
			"Small commits with clear messages are easier to understand and review. Pull brings remote work into your branch; push publishes your commits to a remote repository."
		].join("\n\n")
	},
	{
		title: "Time complexity",
		category: "Algorithms",
		description: "Describe how an algorithm's work grows as its input gets larger.",
		passage: [
			"TIME COMPLEXITY",
			"Time complexity describes how an algorithm's work grows with input size. It helps compare approaches without relying on one computer or one measurement. Big O notation focuses on growth and ignores constant factors.",
			"COMMON GROWTH RATES",
			"Reading one array item by index is O(1). Scanning n items is O(n). Repeatedly halving a sorted search range is O(log n). Comparing every pair can take O(n squared). Efficient comparison sorts commonly take O(n log n).",
			"CHOOSE THE RIGHT CASE",
			"An algorithm can do different amounts of work on inputs of the same size. Linear search is O(1) in the best case when the first item matches, and O(n) in the worst case when the match is last or absent.",
			"Space complexity describes additional memory. Copies of the input often need O(n) space, while an in-place algorithm may need only a small fixed amount."
		].join("\n\n")
	},
	{
		title: "Arrays, lists & hash tables",
		category: "Data structures",
		description: "Compare ways to store collections and the operations each makes efficient.",
		passage: [
			"ARRAYS, LISTS, AND HASH TABLES",
			"A data structure organizes values so a program can use them efficiently. The best choice depends on the operations the program performs most often.",
			"ARRAYS AND LISTS",
			"An array stores values in indexed slots. Reading an item by index is O(1), while searching an unsorted array is O(n). Inserting near the beginning may require shifting many values.",
			"A linked list stores each value in a node connected to another node. Adding after a node you already found can be O(1), but finding a position takes O(n). Links also use extra memory.",
			"HASH TABLES",
			"A hash table maps keys to storage locations. Lookup is O(1) on average, though collisions and resizing can make some operations slower. Use a map for key and value pairs, or a set when only unique keys matter.",
			"Start with the operations you need, then compare their runtime and memory costs."
		].join("\n\n")
	},
	{
		title: "Stacks & queues",
		category: "Data structures",
		description: "Use restricted ordering rules to model nested work and waiting tasks.",
		passage: [
			"STACKS AND QUEUES",
			"Stacks and queues are collections with simple rules for adding and removing values. Those rules make them useful building blocks for many algorithms.",
			"STACK: LAST IN, FIRST OUT",
			"A stack removes the newest item first. Push adds an item and pop removes the top item. Function calls, undo history, and matching parentheses all use stack-like behavior.",
			"QUEUE: FIRST IN, FIRST OUT",
			"A queue removes the oldest waiting item first. Enqueue adds to the back and dequeue removes from the front. Task scheduling and breadth-first search are common uses.",
			"A deque supports adding or removing values at both ends. A priority queue returns the highest or lowest priority item rather than the oldest one. A heap is a common implementation.",
			"Choose a structure by the order in which your program needs to process values."
		].join("\n\n")
	},
	{
		title: "Trees & graphs",
		category: "Data structures",
		description: "Represent hierarchies and general connections, then traverse them safely.",
		passage: [
			"TREES AND GRAPHS",
			"Trees and graphs represent relationships. A tree models a hierarchy. A graph models connections that may branch, loop, or link many items to many others.",
			"TREE STRUCTURE",
			"Tree nodes connect through edges. The root is the starting node, children descend from a parent, and leaves have no children. A binary tree has at most two children per node. Balanced search trees keep their height near log n.",
			"GRAPH STRUCTURE",
			"A graph contains vertices and edges. Edges can be directed or undirected, weighted or unweighted. An adjacency list stores each vertex's neighbors. An adjacency matrix stores every possible pair and uses O(V squared) space.",
			"TRAVERSAL",
			"Depth-first search explores a path before backtracking. Breadth-first search explores nearby vertices first using a queue. A visited set prevents loops from making the search revisit the same vertices forever.",
			"File systems are tree-shaped. Road maps and social networks are graphs."
		].join("\n\n")
	},
	{
		title: "Searching & sorting",
		category: "Algorithms",
		description: "Find values and order collections by using the guarantees in your input.",
		passage: [
			"SEARCHING AND SORTING",
			"Searching finds an item. Sorting arranges items according to a rule. What the input guarantees, especially whether it is already sorted, can change which algorithm is suitable.",
			"LINEAR AND BINARY SEARCH",
			"Linear search checks items one by one and works on any sequence. Its worst-case time is O(n). Binary search requires sorted data. It compares the middle item and discards half of the remaining range, taking O(log n) time.",
			"SORTING TRADE-OFFS",
			"Insertion sort is simple and can work well on small or nearly sorted inputs, but its worst-case time is O(n squared). Merge sort guarantees O(n log n) time and uses extra memory. Quicksort is often fast in practice, but its worst case is O(n squared).",
			"A stable sort keeps equal items in their original relative order. This matters when records are sorted by more than one field.",
			"Before choosing an algorithm, consider input size, memory use, and the properties the result must preserve."
		].join("\n\n")
	},
	{
		title: "Memory & pointers in C",
		category: "C programming",
		description: "Understand addresses, object lifetimes, and responsible allocation in C.",
		passage: [
			"MEMORY AND POINTERS IN C",
			"A variable stores a value at an address. A pointer stores an address. The address-of operator gets a variable's address; dereferencing a pointer accesses the value stored there.",
			"OBJECT LIFETIMES",
			"Local variables usually stop existing when their scope ends. Returning a pointer to a local variable leaves a dangling pointer. Dereference a pointer only while the object it points to is still alive.",
			"DYNAMIC MEMORY",
			"Memory from malloc remains allocated until it is released with free. Check that allocation succeeded, know which code owns the memory, and release it once it is no longer needed. Every error path needs a cleanup plan.",
			"COMMON BUGS",
			"A memory leak is allocated memory that is never released. A use-after-free accesses memory after release. A double free releases the same allocation twice. A buffer overflow writes or reads outside an object's bounds.",
			"For every pointer, know what it points to, how long that object lives, and who frees it."
		].join("\n\n")
	},
	{
		title: "Processes & networking",
		category: "Systems",
		description: "Connect operating-system processes, input and output streams, and web requests.",
		passage: [
			"PROCESSES AND NETWORKING",
			"A program is a file containing instructions. A process is a running instance of a program. The operating system schedules processes and isolates their memory and resources.",
			"INPUT AND OUTPUT",
			"Unix-like processes use standard input, standard output, and standard error. Pipes connect one process's output to another process's input. Redirection sends a stream to a file.",
			"A WEB REQUEST",
			"DNS translates a domain name into an IP address. A client connects to a server and sends an HTTP request. The server replies with a status code, headers, and often a body. HTTPS uses TLS to encrypt the connection and authenticate the server.",
			"EXPECT FAILURES",
			"Files can be missing, permissions can deny access, and networks can time out. Check return values, report useful errors, and do not assume an operation worked just because it was requested."
		].join("\n\n")
	}
];

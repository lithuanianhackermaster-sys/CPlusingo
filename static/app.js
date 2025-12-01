const { createApp } = Vue;

createApp({
    data() {
        return {
            loading: true,
            view: 'home', // 'home', 'lesson'
            curriculum: { levels: [] },
            
            // Lesson State
            currentLevelId: 1,
            currentLessonId: 1,
            // Progress Tracking (Highest Unlocked)
            maxUnlockedLevel: 1,
            maxUnlockedLesson: 1,
            
            currentLesson: null,
            currentTaskIndex: 0,
            userCode: '',
            executionOutput: '',
            executionError: '',
            feedbackState: null, // null, 'correct', 'incorrect'
            showCompletion: false,

            // Playground State
            playgroundCode: '#include <iostream>\n\nint main() {\n    std::cout << "Hello, C++!" << std::endl;\n    return 0;\n}',
            playgroundOutput: '',
            playgroundError: '',
            
            // UI State
            expandedLevels: [1], // Default Level 1 expanded

            // Themes
            themes: {
                light: { name: 'Light Mode', class: 'bg-white text-gray-900' },
                dark: { name: 'Dark Mode', class: 'bg-gray-900 text-white' }
            },
            currentTheme: 'light',

            // Guidebook Data (C++ Edition)
            guidebookSections: [
                {
                    title: "1. Basics & Variables",
                    topics: [
                        { 
                            title: "Structure of C++", 
                            content: "Every C++ program starts with the main() function. We include libraries like <iostream> to use input/output features.", 
                            code: "#include <iostream>\n\nint main() {\n    std::cout << \"Hello World!\";\n    return 0;\n}" 
                        },
                        { 
                            title: "Variables", 
                            content: "Variables store data. In C++, you must specify the type (int, double, char, bool, string).", 
                            code: "int age = 25;\ndouble price = 19.99;\nchar grade = 'A';\nbool isHappy = true;" 
                        },
                        { 
                            title: "Output (cout)", 
                            content: "Use std::cout to print text. The << operator sends data to the output stream. std::endl creates a new line.", 
                            code: "std::cout << \"Age: \" << age << std::endl;" 
                        },
                        { 
                            title: "Comments", 
                            content: "Use // for single-line comments and /* */ for multi-line comments.", 
                            code: "// This is a comment\n/* This is a\n   multi-line comment */" 
                        }
                    ]
                },
                {
                    title: "2. Input & Operations",
                    topics: [
                        { 
                            title: "Input (cin)", 
                            content: "Use std::cin to get user input. The >> operator sends data from the input stream to a variable.", 
                            code: "int number;\nstd::cout << \"Enter a number: \";\nstd::cin >> number;" 
                        },
                        { 
                            title: "Arithmetic", 
                            content: "Standard math operators: + (add), - (subtract), * (multiply), / (divide), % (modulus/remainder).", 
                            code: "int sum = 10 + 5;\nint remainder = 10 % 3; // Result is 1" 
                        },
                        { 
                            title: "Increment/Decrement", 
                            content: "++ increases a value by 1, -- decreases it by 1.", 
                            code: "int x = 5;\nx++; // x is now 6" 
                        }
                    ]
                },
                {
                    title: "3. Control Flow",
                    topics: [
                        { 
                            title: "If Statements", 
                            content: "Execute code only if a condition is true.", 
                            code: "if (age >= 18) {\n    std::cout << \"Adult\";\n}" 
                        },
                        { 
                            title: "Else / Else If", 
                            content: "Handle false conditions or check multiple conditions.", 
                            code: "if (score > 90) {\n    std::cout << \"A\";\n} else if (score > 80) {\n    std::cout << \"B\";\n} else {\n    std::cout << \"C\";\n}" 
                        },
                        { 
                            title: "Switch Statement", 
                            content: "Select one of many code blocks to be executed.", 
                            code: "switch(day) {\n  case 1:\n    std::cout << \"Monday\";\n    break;\n  case 2:\n    std::cout << \"Tuesday\";\n    break;\n  default:\n    std::cout << \"Other\";\n}" 
                        }
                    ]
                },
                {
                    title: "4. Loops",
                    topics: [
                        { 
                            title: "For Loop", 
                            content: "Repeat code a specific number of times.", 
                            code: "for (int i = 0; i < 5; i++) {\n    std::cout << i << \" \";\n}" 
                        },
                        { 
                            title: "While Loop", 
                            content: "Repeat code as long as a condition is true.", 
                            code: "int i = 0;\nwhile (i < 5) {\n    std::cout << i;\n    i++;\n}" 
                        },
                        { 
                            title: "Do-While Loop", 
                            content: "Like a while loop, but always executes the block at least once.", 
                            code: "int i = 0;\ndo {\n    std::cout << i;\n    i++;\n} while (i < 5);" 
                        }
                    ]
                },
                {
                    title: "5. Arrays & Strings",
                    topics: [
                        { 
                            title: "Arrays", 
                            content: "Store multiple values of the same type in a fixed-size list.", 
                            code: "int numbers[3] = {10, 20, 30};\nstd::cout << numbers[0]; // 10" 
                        },
                        { 
                            title: "Strings", 
                            content: "The std::string class (requires <string>) handles text much better than char arrays.", 
                            code: "#include <string>\nstd::string name = \"Alice\";\nstd::cout << name.length();" 
                        },
                        { 
                            title: "Looping Arrays", 
                            content: "Iterate through array elements.", 
                            code: "for (int i = 0; i < 3; i++) {\n    std::cout << numbers[i];\n}" 
                        }
                    ]
                },
                {
                    title: "6. Functions",
                    topics: [
                        { 
                            title: "Defining Functions", 
                            content: "Functions are blocks of code that perform a task. They must be declared before main() or prototyped.", 
                            code: "void sayHello() {\n    std::cout << \"Hello!\";\n}\n\nint main() {\n    sayHello();\n    return 0;\n}" 
                        },
                        { 
                            title: "Parameters & Return", 
                            content: "Pass data to functions and return results.", 
                            code: "int add(int a, int b) {\n    return a + b;\n}" 
                        },
                        { 
                            title: "Pass by Reference", 
                            content: "Use & to modify the original variable passed to a function.", 
                            code: "void increment(int &x) {\n    x++;\n}" 
                        }
                    ]
                },
                {
                    title: "7. Pointers & References",
                    topics: [
                        { 
                            title: "References", 
                            content: "A reference is an alias for an existing variable. Created with &.", 
                            code: "string food = \"Pizza\";\nstring &meal = food;\nmeal = \"Burger\"; // Changes food too" 
                        },
                        { 
                            title: "Pointers", 
                            content: "A pointer stores the memory address of another variable. Created with *.", 
                            code: "int val = 10;\nint* ptr = &val;\nstd::cout << ptr; // Prints address\nstd::cout << *ptr; // Prints 10 (Dereference)" 
                        },
                        { 
                            title: "Null Pointer", 
                            content: "Always initialize pointers. Use nullptr if they don't point anywhere yet.", 
                            code: "int* ptr = nullptr;" 
                        }
                    ]
                },
                {
                    title: "8. Object-Oriented Programming",
                    topics: [
                        { 
                            title: "Classes & Objects", 
                            content: "Classes are blueprints. Objects are instances of classes.", 
                            code: "class Car {\n  public:\n    string brand;\n    void honk() { cout << \"Beep!\"; }\n};\n\nCar myCar;\nmyCar.brand = \"Ford\";" 
                        },
                        { 
                            title: "Constructors", 
                            content: "Special method called when an object is created.", 
                            code: "class Car {\n  public:\n    Car() {\n        cout << \"Car created!\";\n    }\n};" 
                        },
                        { 
                            title: "Access Specifiers", 
                            content: "public (accessible everywhere), private (accessible only inside class), protected (accessible in inherited classes).", 
                            code: "class Account {\n  private:\n    double balance;\n  public:\n    void deposit(double amt) { ... }\n};" 
                        }
                    ]
                },
                {
                    title: "9. Advanced OOP",
                    topics: [
                        { 
                            title: "Inheritance", 
                            content: "Derive a new class from an existing one using :.", 
                            code: "class Vehicle { ... };\nclass Car : public Vehicle { ... };" 
                        },
                        { 
                            title: "Polymorphism", 
                            content: "Use virtual functions to allow overridden methods to be called on base pointers.", 
                            code: "class Animal {\n  public:\n    virtual void sound() { cout << \"...\"; }\n};\nclass Dog : public Animal {\n    void sound() override { cout << \"Woof\"; }\n};" 
                        }
                    ]
                },
                {
                    title: "10. STL (Standard Template Library)",
                    topics: [
                        { 
                            title: "Vectors", 
                            content: "Dynamic arrays that can resize automatically. Requires <vector>.", 
                            code: "#include <vector>\nstd::vector<int> nums = {1, 2, 3};\nnums.push_back(4);" 
                        },
                        { 
                            title: "Maps", 
                            content: "Key-value pairs (like dictionaries). Requires <map>.", 
                            code: "#include <map>\nstd::map<string, int> ages;\nages[\"Alice\"] = 25;" 
                        }
                    ]
                }
            ],
            
            // Quests Data
            quests: [
                { id: 1, title: "Earn 50 XP", icon: "🔥", progress: 25, total: 50, color: "orange" },
                { id: 2, title: "Complete 3 Lessons", icon: "⚡", progress: 1, total: 3, color: "blue" },
                { id: 3, title: "Write 100 Lines of C++", icon: "💻", progress: 42, total: 100, color: "purple" },
                { id: 4, title: "Solve a Hard Challenge", icon: "🏆", progress: 0, total: 1, color: "yellow" },
                { id: 5, title: "Help a Friend (Mock)", icon: "🤝", progress: 0, total: 1, color: "pink" }
            ]
        }
    },
    computed: {
        currentTask() {
            if (!this.currentLesson) return null;
            return this.currentLesson.tasks[this.currentTaskIndex];
        },
        progress() {
            if (!this.currentLesson) return 0;
            return ((this.currentTaskIndex) / this.currentLesson.tasks.length) * 100;
        },
        continueButtonText() {
            if (this.feedbackState === 'correct') return 'Continue';
            if (this.feedbackState === 'incorrect') return 'Retry';
            if (this.currentTask && this.currentTask.type === 'theory') return 'Got it';
            return 'Check';
        },
        continueButtonClass() {
            if (this.feedbackState === 'correct') return 'bg-green-500 hover:bg-green-600 border-green-700';
            if (this.feedbackState === 'incorrect') return 'bg-red-500 hover:bg-red-600 border-red-700';
            if (this.currentTask && this.currentTask.type === 'theory') return 'bg-green-500 hover:bg-green-600 border-green-700';
            return 'bg-green-500 hover:bg-green-600 border-green-700';
        },
        footerClass() {
            if (this.feedbackState === 'correct') return 'bg-green-100 border-green-200';
            if (this.feedbackState === 'incorrect') return 'bg-red-100 border-red-200';
            return 'bg-white';
        }
    },
    async mounted() {
        this.loadState(); // Load saved progress
        try {
            await this.fetchCurriculum();
        } catch (e) {
            console.error("Critical error fetching curriculum:", e);
            // Fallback data to prevent white screen
            this.curriculum = { levels: [{ id: 1, title: "Level 1: Basics", description: "Start here", lessons: [] }] };
        }
        setTimeout(() => {
            this.loading = false;
        }, 1500); // Fake loading for effect
    },
    methods: {
        saveState() {
            const state = {
                maxUnlockedLevel: this.maxUnlockedLevel,
                maxUnlockedLesson: this.maxUnlockedLesson,
                currentTheme: this.currentTheme,
                expandedLevels: this.expandedLevels,
                quests: this.quests
            };
            localStorage.setItem('cplusingo_v1', JSON.stringify(state));
        },
        loadState() {
            const saved = localStorage.getItem('cplusingo_v1');
            if (saved) {
                try {
                    const state = JSON.parse(saved);
                    this.maxUnlockedLevel = state.maxUnlockedLevel || 1;
                    this.maxUnlockedLesson = state.maxUnlockedLesson || 1;
                    this.currentTheme = state.currentTheme || 'light';
                    this.expandedLevels = state.expandedLevels || [1];
                    if (state.quests) this.quests = state.quests;
                } catch (e) {
                    console.error("Failed to load state, resetting", e);
                    localStorage.removeItem('cplusingo_v1');
                }
            }
        },
        setTheme(themeKey) {
            this.currentTheme = themeKey;
            this.saveState();
        },
        toggleLevel(levelId) {
            if (this.expandedLevels.includes(levelId)) {
                this.expandedLevels = [];
            } else {
                this.expandedLevels = [levelId];
            }
        },
        isLevelExpanded(levelId) {
            return this.expandedLevels.includes(levelId);
        },
        getLessonButtonClass(levelId, lessonId) {
            const isCurrent = levelId === this.maxUnlockedLevel && lessonId === this.maxUnlockedLesson;
            const isCompleted = levelId < this.maxUnlockedLevel || (levelId === this.maxUnlockedLevel && lessonId < this.maxUnlockedLesson);
            
            if (isCurrent) {
                return 'bg-green-500 border-green-700 text-white hover:bg-green-400 ring-4 ring-green-200 transform scale-110';
            } else if (isCompleted) {
                return 'bg-yellow-400 border-yellow-600 text-white hover:bg-yellow-300'; // Completed
            } else {
                return 'bg-gray-200 border-gray-300 text-gray-400 cursor-not-allowed opacity-60'; // Locked
            }
        },
        getLessonIcon(levelId, lessonId) {
            const isCurrent = levelId === this.maxUnlockedLevel && lessonId === this.maxUnlockedLesson;
            const isCompleted = levelId < this.maxUnlockedLevel || (levelId === this.maxUnlockedLevel && lessonId < this.maxUnlockedLesson);

            if (isCurrent) {
                return 'fa-star';
            } else if (isCompleted) {
                return 'fa-check';
            } else {
                return 'fa-lock';
            }
        },
        isCurrentLesson(levelId, lessonId) {
            return levelId === this.maxUnlockedLevel && lessonId === this.maxUnlockedLesson;
        },
        async fetchCurriculum() {
            try {
                const res = await fetch('/api/curriculum');
                if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
                this.curriculum = await res.json();
                if (!this.curriculum || !this.curriculum.levels) {
                    throw new Error("Invalid curriculum data");
                }
            } catch (e) {
                console.error("Failed to fetch curriculum", e);
                throw e; // Re-throw to be caught in mounted
            }
        },
        startLesson(levelId, lessonId) {
            if (levelId > this.maxUnlockedLevel || (levelId === this.maxUnlockedLevel && lessonId > this.maxUnlockedLesson)) {
                return;
            }

            this.currentLevelId = levelId;
            this.currentLessonId = lessonId;
            
            const level = this.curriculum.levels.find(l => l.id === levelId);
            const lesson = level.lessons.find(l => l.id === lessonId);
            
            if (!lesson.tasks || lesson.tasks.length === 0) {
                lesson.tasks = this.generateClientSideTasks(levelId, lessonId);
            }

            this.currentLesson = lesson;
            this.currentTaskIndex = 0;
            this.resetTaskState();
            this.view = 'lesson';
        },
        generateClientSideTasks(levelId, lessonId) {
            const tasks = [];
            
            // Game Dev Curriculum (Level 50+)
            if (levelId >= 50) {
                const gameTopics = [
                    "Text Adventure Basics", "Guess the Number Logic", "Tic Tac Toe Logic", 
                    "Game Loops", "Player Classes", "Inventory Systems", 
                    "NPC Interaction", "Simple Pathfinding", "Turn-Based Combat", "Save/Load Systems"
                ];
                const topic = gameTopics[(levelId - 50) % gameTopics.length];

                // 1. Theory
                tasks.push({
                    id: 1,
                    type: "theory",
                    content: `Welcome to Game Development in C++! In this lesson, we explore ${topic}. Games require logic, state management, and creativity.`,
                    example: `// Game Dev Concept: ${topic}\n#include <iostream>\n\nclass Game {\npublic:\n    void start() {\n        std::cout << "Starting ${topic} game..." << std::endl;\n    }\n};`
                });

                // 2. Code Tasks
                for (let i = 2; i <= 11; i++) {
                    const val = (i * levelId) % 100;
                    tasks.push({
                        id: i,
                        type: "code",
                        instruction: `Create a function that returns ${val} to simulate a game score.`,
                        initialCode: `#include <iostream>\n\nint get_score() {\n    // Return ${val}\n    return 0;\n}\n\nint main() {\n    std::cout << get_score() << std::endl;\n    return 0;\n}`,
                        expectedOutput: `${val}\n`,
                        hint: `return ${val};`
                    });
                }
                return tasks;
            }

            // Standard Curriculum
            const topics = ["Variables", "Loops", "Functions", "Arrays", "Pointers", "Classes", "References", "File I/O", "Exceptions", "Templates"];
            const topic = topics[(levelId - 1) % topics.length];

            // Detailed Explanations
            const topicDetails = {
                "Variables": {
                    explanation: "Variables are containers for storing data values. In C++, you must declare the type.",
                    examples: [
                        { title: "Integer", code: "int score = 100;\nstd::cout << score;" },
                        { title: "Double", code: "double price = 19.99;\nstd::cout << price;" },
                        { title: "String", code: "#include <string>\nstd::string name = \"C++\";" }
                    ]
                },
                "Loops": {
                    explanation: "Loops allow you to repeat a block of code multiple times.",
                    examples: [
                        { title: "For Loop", code: "for (int i = 0; i < 5; i++) {\n    std::cout << i;\n}" },
                        { title: "While Loop", code: "int count = 0;\nwhile (count < 3) {\n    std::cout << count;\n    count++;\n}" }
                    ]
                },
                "Functions": {
                    explanation: "Functions are reusable blocks of code. They must specify a return type.",
                    examples: [
                        { title: "Definition", code: "void greet() {\n    std::cout << \"Hello!\";\n}" },
                        { title: "Return Value", code: "int add(int a, int b) {\n    return a + b;\n}" }
                    ]
                },
                "Arrays": {
                    explanation: "Arrays store multiple values of the same type in contiguous memory.",
                    examples: [
                        { title: "Create Array", code: "int nums[3] = {1, 2, 3};" },
                        { title: "Access Item", code: "std::cout << nums[0]; // 1" }
                    ]
                },
                "Pointers": {
                    explanation: "Pointers store memory addresses. They are powerful but require care.",
                    examples: [
                        { title: "Create Pointer", code: "int x = 10;\nint* ptr = &x;" },
                        { title: "Dereference", code: "std::cout << *ptr; // 10" }
                    ]
                },
                "Classes": {
                    explanation: "Classes are the foundation of OOP in C++.",
                    examples: [
                        { title: "Class Def", code: "class Dog {\npublic:\n    void bark() { std::cout << \"Woof\"; }\n};" },
                        { title: "Object", code: "Dog myDog;\nmyDog.bark();" }
                    ]
                },
                "References": {
                    explanation: "References are aliases for variables. They are safer than pointers.",
                    examples: [
                        { title: "Reference", code: "int x = 10;\nint &ref = x;\nref = 20; // x is now 20" }
                    ]
                },
                "File I/O": {
                    explanation: "Use <fstream> for file operations.",
                    examples: [
                        { title: "Write File", code: "#include <fstream>\nstd::ofstream file(\"test.txt\");\nfile << \"Hello\";" }
                    ]
                },
                "Exceptions": {
                    explanation: "Handle runtime errors with try-catch blocks.",
                    examples: [
                        { title: "Try/Catch", code: "try {\n    throw 20;\n} catch (int e) {\n    std::cout << \"Error: \" << e;\n}" }
                    ]
                },
                "Templates": {
                    explanation: "Templates allow you to write generic code that works with any data type.",
                    examples: [
                        { title: "Template Function", code: "template <typename T>\nT add(T a, T b) {\n    return a + b;\n}" }
                    ]
                }
            };

            const details = topicDetails[topic] || { 
                explanation: `In this lesson, we will practice ${topic} in C++.`,
                examples: [{ title: "Example", code: `// Example of ${topic}\nstd::cout << "Practicing ${topic}";` }]
            };

            // 1. Theory
            let theoryContent = `${details.explanation}\n\n`;
            details.examples.forEach(ex => {
                theoryContent += `### ${ex.title}\n${ex.code}\n\n`;
            });

            tasks.push({
                id: 1,
                type: "theory",
                content: details.explanation,
                examples: details.examples
            });

            // 2. Code Tasks
            for (let i = 2; i <= 11; i++) {
                const a = i * levelId;
                const b = i + lessonId;
                const expected = a + b;
                tasks.push({
                    id: i,
                    type: "code",
                    instruction: `Calculate the sum of ${a} and ${b} and print it.`,
                    initialCode: `#include <iostream>\n\nint main() {\n    // Calculate ${a} + ${b}\n    std::cout << 0 << std::endl;\n    return 0;\n}`,
                    expectedOutput: `${expected}\n`,
                    hint: `std::cout << ${a} + ${b} << std::endl;`
                });
            }
            return tasks;
        },
        resetTaskState() {
            this.userCode = this.currentTask.initialCode || '';
            this.executionOutput = '';
            this.executionError = '';
            this.feedbackState = null;
        },
        async runCode() {
            this.executionOutput = 'Compiling & Running...';
            this.executionError = '';
            
            try {
                const res = await fetch('/api/run', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ code: this.userCode })
                });
                const data = await res.json();
                this.executionOutput = data.output;
                this.executionError = data.error;
            } catch (e) {
                this.executionError = "Network error";
            }
        },
        async runPlaygroundCode() {
            this.playgroundOutput = 'Compiling & Running...';
            this.playgroundError = '';
            
            try {
                const res = await fetch('/api/run', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ code: this.playgroundCode })
                });
                const data = await res.json();
                this.playgroundOutput = data.output;
                this.playgroundError = data.error;
            } catch (e) {
                this.playgroundError = "Network error";
            }
        },
        loadGameTemplate() {
            this.playgroundCode = '#include <iostream>\n#include <string>\n\nint main() {\n    std::string name;\n    std::cout << "What is your name? ";\n    std::cin >> name;\n    std::cout << "Welcome, " << name << "!" << std::endl;\n    return 0;\n}';
        },
        async handleContinue() {
            if (this.currentTask.type === 'theory') {
                this.nextTask();
                return;
            }
            if (this.feedbackState === 'correct') {
                this.nextTask();
                return;
            }
            if (this.feedbackState === 'incorrect') {
                this.feedbackState = null;
                this.executionError = '';
                return;
            }
            await this.checkCode();
        },
        async checkCode() {
            try {
                const res = await fetch('/api/submit', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        code: this.userCode,
                        taskId: this.currentTask.id,
                        lessonId: this.currentLessonId,
                        levelId: this.currentLevelId
                    })
                });
                const data = await res.json();
                
                this.executionOutput = data.userOutput;
                
                if (data.correct) {
                    this.feedbackState = 'correct';
                    this.executionError = '';
                } else {
                    this.feedbackState = 'incorrect';
                    if (data.error) {
                        this.executionError = data.error;
                    } else if (!data.userOutput || data.userOutput.trim() === '') {
                        this.executionError = "No output detected. Did you use std::cout?";
                    } else {
                        this.executionError = "Output didn't match expected.";
                    }
                }
            } catch (e) {
                console.error(e);
                this.executionError = "Error submitting code.";
            }
        },
        nextTask() {
            if (this.currentTaskIndex < this.currentLesson.tasks.length - 1) {
                this.currentTaskIndex++;
                this.resetTaskState();
            } else {
                this.showCompletion = true;
            }
        },
        finishLesson() {
            if (this.currentLevelId === this.maxUnlockedLevel && this.currentLessonId === this.maxUnlockedLesson) {
                this.maxUnlockedLesson++;
                if (this.maxUnlockedLesson > 100) {
                    this.maxUnlockedLevel++;
                    this.maxUnlockedLesson = 1;
                    if (!this.expandedLevels.includes(this.maxUnlockedLevel)) {
                        this.expandedLevels.push(this.maxUnlockedLevel);
                    }
                }
            }
            
            this.quests[0].progress = Math.min(this.quests[0].progress + 10, this.quests[0].total);
            this.quests[1].progress = Math.min(this.quests[1].progress + 1, this.quests[1].total);
            this.quests[2].progress = Math.min(this.quests[2].progress + 15, this.quests[2].total);

            this.saveState();
            this.showCompletion = false;
            this.view = 'home';
            this.currentLesson = null;
        }
    }
}).mount('#app');

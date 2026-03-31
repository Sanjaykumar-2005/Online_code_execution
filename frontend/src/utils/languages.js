export const LANGUAGES = [
  {
    id: 'python',
    name: 'Python',
    monacoId: 'python',
    pistonId: 'python',
    version: '3.10.0',
    extension: 'py',
    icon: '🐍',
    color: '#3776ab',
    boilerplate: `# Python 3.10\n# Write your code here\n\ndef main():\n    name = input("Enter your name: ")\n    print(f"Hello, {name}! Welcome to CodeForge.")\n    \n    # Example: Sum of numbers\n    numbers = [1, 2, 3, 4, 5]\n    print(f"Sum of {numbers} = {sum(numbers)}")\n\nif __name__ == "__main__":\n    main()\n`
  },
  {
    id: 'cpp',
    name: 'C++',
    monacoId: 'cpp',
    pistonId: 'c++',
    version: '10.2.0',
    extension: 'cpp',
    icon: '⚙️',
    color: '#00599c',
    runtime: 'gcc',
    boilerplate: `// C++ (GCC 10.2.0)\n#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\nint main() {\n    string name;\n    cout << "Enter your name: ";\n    cin >> name;\n    cout << "Hello, " << name << "! Welcome to CodeForge." << endl;\n    \n    // Example: Sum of array\n    vector<int> nums = {1, 2, 3, 4, 5};\n    int sum = 0;\n    for (int n : nums) sum += n;\n    cout << "Sum = " << sum << endl;\n    \n    return 0;\n}\n`
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    monacoId: 'javascript',
    pistonId: 'javascript',
    version: '18.15.0',
    extension: 'js',
    icon: '🟨',
    color: '#f7df1e',
    runtime: 'node',
    boilerplate: `// JavaScript (Node.js 18.15.0)\n\nfunction main() {\n    console.log("Hello from CodeForge! 🚀");\n    \n    // Example: Array operations\n    const numbers = [1, 2, 3, 4, 5];\n    const sum = numbers.reduce((a, b) => a + b, 0);\n    console.log(\`Sum of [\${numbers}] = \${sum}\`);\n    \n    // Example: Object destructuring\n    const user = { name: "CodeForge", type: "IDE" };\n    const { name, type } = user;\n    console.log(\`\\n\${name} is an online \${type}\`);\n}\n\nmain();\n`
  },
  {
    id: 'java',
    name: 'Java',
    monacoId: 'java',
    pistonId: 'java',
    version: '15.0.2',
    extension: 'java',
    icon: '☕',
    color: '#ed8b00',
    boilerplate: `// Java 15.0.2\nimport java.util.Scanner;\nimport java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.print("Enter your name: ");\n        String name = scanner.nextLine();\n        System.out.println("Hello, " + name + "! Welcome to CodeForge.");\n        \n        // Example: Array sum\n        int[] numbers = {1, 2, 3, 4, 5};\n        int sum = Arrays.stream(numbers).sum();\n        System.out.println("Sum = " + sum);\n    }\n}\n`
  },
  {
    id: 'c',
    name: 'C',
    monacoId: 'c',
    pistonId: 'c',
    version: '10.2.0',
    extension: 'c',
    icon: '🔧',
    color: '#a8b9cc',
    runtime: 'gcc',
    boilerplate: `// C (GCC 10.2.0)\n#include <stdio.h>\n\nint main() {\n    char name[100];\n    printf("Enter your name: ");\n    scanf("%s", name);\n    printf("Hello, %s! Welcome to CodeForge.\\n", name);\n    \n    // Example: Sum of array\n    int nums[] = {1, 2, 3, 4, 5};\n    int sum = 0;\n    for (int i = 0; i < 5; i++) sum += nums[i];\n    printf("Sum = %d\\n", sum);\n    \n    return 0;\n}\n`
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    monacoId: 'typescript',
    pistonId: 'typescript',
    version: '5.0.3',
    extension: 'ts',
    icon: '🔷',
    color: '#3178c6',
    boilerplate: `// TypeScript 5.0.3\n\ninterface User {\n    name: string;\n    language: string;\n}\n\nfunction greet(user: User): string {\n    return \`Hello, \${user.name}! You're coding in \${user.language}.\`;\n}\n\nconst user: User = {\n    name: "Developer",\n    language: "TypeScript"\n};\n\nconsole.log(greet(user));\n\n// Example: Generic function\nfunction reverseArray<T>(arr: T[]): T[] {\n    return [...arr].reverse();\n}\n\nconsole.log(reverseArray([1, 2, 3, 4, 5]));\n`
  },
  {
    id: 'rust',
    name: 'Rust',
    monacoId: 'rust',
    pistonId: 'rust',
    version: '1.68.2',
    extension: 'rs',
    icon: '🦀',
    color: '#ce422b',
    boilerplate: `// Rust 1.68.2\nuse std::io;\n\nfn main() {\n    println!("Hello from CodeForge! 🦀");\n    \n    // Example: Vector operations\n    let numbers = vec![1, 2, 3, 4, 5];\n    let sum: i32 = numbers.iter().sum();\n    println!("Sum of {:?} = {}", numbers, sum);\n    \n    // Example: String input\n    println!("Enter your name:");\n    let mut name = String::new();\n    io::stdin().read_line(&mut name).expect("Failed to read");\n    println!("Welcome, {}!", name.trim());\n}\n`
  },
  {
    id: 'go',
    name: 'Go',
    monacoId: 'go',
    pistonId: 'go',
    version: '1.16.2',
    extension: 'go',
    icon: '🐹',
    color: '#00add8',
    boilerplate: `// Go 1.16.2\npackage main\n\nimport (\n\t"fmt"\n)\n\nfunc main() {\n\tfmt.Println("Hello from CodeForge! 🐹")\n\n\t// Example: Sum of slice\n\tnumbers := []int{1, 2, 3, 4, 5}\n\tsum := 0\n\tfor _, n := range numbers {\n\t\tsum += n\n\t}\n\tfmt.Printf("Sum of %v = %d\\n", numbers, sum)\n}\n`
  },
  {
    id: 'ruby',
    name: 'Ruby',
    monacoId: 'ruby',
    pistonId: 'ruby',
    version: '3.0.1',
    extension: 'rb',
    icon: '💎',
    color: '#cc342d',
    boilerplate: `# Ruby 3.0.1\n\nputs "Hello from CodeForge! 💎"\n\n# Example: Array operations\nnumbers = [1, 2, 3, 4, 5]\nputs "Sum of #{numbers} = #{numbers.sum}"\n\n# Example: Hash\nuser = { name: "Developer", tool: "CodeForge" }\nputs "#{user[:name]} uses #{user[:tool]}"\n`
  },
  {
    id: 'php',
    name: 'PHP',
    monacoId: 'php',
    pistonId: 'php',
    version: '8.2.3',
    extension: 'php',
    icon: '🐘',
    color: '#777bb4',
    boilerplate: `<?php\n// PHP 8.2.3\n\necho "Hello from CodeForge! 🐘\\n";\n\n// Example: Array operations\n$numbers = [1, 2, 3, 4, 5];\n$sum = array_sum($numbers);\necho "Sum of [" . implode(", ", $numbers) . "] = $sum\\n";\n\n// Example: Associative array\n$user = ["name" => "Developer", "tool" => "CodeForge"];\necho "{$user['name']} uses {$user['tool']}\\n";\n?>\n`
  }
];

export function getLanguageById(id) {
  return LANGUAGES.find(lang => lang.id === id) || LANGUAGES[0];
}

export function getDefaultBoilerplate(languageId) {
  const lang = getLanguageById(languageId);
  return lang.boilerplate;
}

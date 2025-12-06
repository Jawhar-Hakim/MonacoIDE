export const LANGUAGE_VERSIONS = {
  javascript: "18.15.0",
  python: "3.13.0",
  java: "15.0.2",
  csharp: "6.12.0",
  php: "8.2.3",
};

export const CODE_SNIPPETS = {
  javascript: `function greet(name) {
    return "Hello, " + name + "!";
}
console.log(greet("World"));`,
  python: `def greet(name):
    return "Hello, " + name + "!"

print(greet("World"))`,
  java: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,
  csharp: `using System;

class Program {
    static void Main() {
        Console.WriteLine("Hello, World!");
    }
}`,
  php: `<?php
echo "Hello, World!";
?>`,
};

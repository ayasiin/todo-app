import { useState } from 'react'
import './App.css'
import { Trash2, Plus, CheckCircle2, Circle, BookOpen, Code, Lightbulb } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface Todo {
  id: number;        // number type - for unique identifiers
  text: string;      // string type - for text content
  completed: boolean; // boolean type - true or false
}

function App() {
  
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Learn JavaScript basics", completed: true },
    { id: 2, text: "Build a Todo App", completed: false },
    { id: 3, text: "Master React", completed: false }
  ]);
  
  const [newTodo, setNewTodo] = useState("");
  const [activeTab, setActiveTab] = useState("app");

  
  const addTodo = () => {
    if (newTodo.trim()) {
      const todo: Todo = {
        id: Date.now(), // Use timestamp as unique ID
        text: newTodo,
        completed: false
      };
      
      setTodos([...todos, todo]);
      
      setNewTodo("");
    }
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
            Learn JavaScript by Building
          </h1>
          <p className="text-lg text-gray-600">
            Interactive Todo App Tutorial
          </p>
        </div>

        {/* Main Content with Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="app" className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Todo App
            </TabsTrigger>
            <TabsTrigger value="tutorial" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Tutorial
            </TabsTrigger>
            <TabsTrigger value="concepts" className="flex items-center gap-2">
              <Code className="w-4 h-4" />
              JS Concepts
            </TabsTrigger>
          </TabsList>

          {/* Tab 1: Todo App */}
          <TabsContent value="app">
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl">My Todo List</CardTitle>
                <CardDescription>
                  {completedCount} of {totalCount} tasks completed
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Input Section */}
                <div className="flex gap-2 mb-6">
                  <Input
                    type="text"
                    placeholder="Add a new todo..."
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="flex-1"
                  />
                  <Button onClick={addTodo} className="bg-indigo-600 hover:bg-indigo-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Add
                  </Button>
                </div>

                {/* Todo List */}
                <div className="space-y-2">
                  {todos.length === 0 ? (
                    <p className="text-center text-gray-500 py-8">
                      No todos yet. Add one above!
                    </p>
                  ) : (
                    todos.map((todo) => (
                      <div
                        key={todo.id}
                        className="flex items-center gap-3 p-3 bg-white border rounded-lg hover:shadow-md transition-shadow"
                      >
                        <button
                          onClick={() => toggleTodo(todo.id)}
                          className="flex-shrink-0"
                        >
                          {todo.completed ? (
                            <CheckCircle2 className="w-6 h-6 text-green-500" />
                          ) : (
                            <Circle className="w-6 h-6 text-gray-400" />
                          )}
                        </button>
                        <span
                          className={`flex-1 ${
                            todo.completed
                              ? 'line-through text-gray-400'
                              : 'text-gray-800'
                          }`}
                        >
                          {todo.text}
                        </span>
                        <button
                          onClick={() => deleteTodo(todo.id)}
                          className="flex-shrink-0 text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab 2: Tutorial */}
          <TabsContent value="tutorial">
            <div className="space-y-4">
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="w-6 h-6 text-indigo-600" />
                    JavaScript Tutorial: Building a Todo App
                  </CardTitle>
                  <CardDescription>
                    Learn JavaScript fundamentals through practical examples
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Lesson 1 */}
                  <div className="border-l-4 border-indigo-500 pl-4">
                    <h3 className="text-xl font-semibold mb-2">1. Variables and Data Types</h3>
                    <p className="text-gray-700 mb-2">
                      JavaScript has three ways to declare variables: <code className="bg-gray-100 px-2 py-1 rounded">const</code>, <code className="bg-gray-100 px-2 py-1 rounded">let</code>, and <code className="bg-gray-100 px-2 py-1 rounded">var</code> (avoid var).
                    </p>
                    <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm">
                      <div className="text-green-400">// Use const for values that won't change</div>
                      <div>const name = "John";</div>
                      <div className="text-green-400 mt-2">// Use let for values that will change</div>
                      <div>let count = 0;</div>
                      <div>count = count + 1; // Now count is 1</div>
                      <div className="text-green-400 mt-2">// Basic data types:</div>
                      <div>const number = 42;          // Number</div>
                      <div>const text = "Hello";       // String</div>
                      <div>const isTrue = true;        // Boolean</div>
                      <div>const items = [1, 2, 3];    // Array</div>
                      <div>const person = {`{ name: "John" }`}; // Object</div>
                    </div>
                  </div>

                  {/* Lesson 2 */}
                  <div className="border-l-4 border-green-500 pl-4">
                    <h3 className="text-xl font-semibold mb-2">2. Functions</h3>
                    <p className="text-gray-700 mb-2">
                      Functions are reusable blocks of code. Modern JavaScript uses arrow functions.
                    </p>
                    <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm">
                      <div className="text-green-400">// Traditional function</div>
                      <div>function greet(name) {`{`}</div>
                      <div>  return "Hello " + name;</div>
                      <div>{`}`}</div>
                      <div className="text-green-400 mt-2">// Arrow function (modern)</div>
                      <div>const greet = (name) =&gt; {`{`}</div>
                      <div>  return "Hello " + name;</div>
                      <div>{`}`}</div>
                      <div className="text-green-400 mt-2">// Short arrow function</div>
                      <div>const greet = (name) =&gt; "Hello " + name;</div>
                      <div className="text-green-400 mt-2">// Using the function</div>
                      <div>console.log(greet("Alice")); // "Hello Alice"</div>
                    </div>
                  </div>

                  {/* Lesson 3 */}
                  <div className="border-l-4 border-purple-500 pl-4">
                    <h3 className="text-xl font-semibold mb-2">3. Arrays and Array Methods</h3>
                    <p className="text-gray-700 mb-2">
                      Arrays store lists of items. JavaScript has powerful methods to work with arrays.
                    </p>
                    <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm">
                      <div>const numbers = [1, 2, 3, 4, 5];</div>
                      <div className="text-green-400 mt-2">// map: Transform each item</div>
                      <div>const doubled = numbers.map(n =&gt; n * 2);</div>
                      <div className="text-gray-400">// [2, 4, 6, 8, 10]</div>
                      <div className="text-green-400 mt-2">// filter: Keep items that pass a test</div>
                      <div>const evens = numbers.filter(n =&gt; n % 2 === 0);</div>
                      <div className="text-gray-400">// [2, 4]</div>
                      <div className="text-green-400 mt-2">// find: Get first item that matches</div>
                      <div>const found = numbers.find(n =&gt; n &gt; 3);</div>
                      <div className="text-gray-400">// 4</div>
                      <div className="text-green-400 mt-2">// Spread operator: Copy arrays</div>
                      <div>const morNumbers = [...numbers, 6, 7];</div>
                      <div className="text-gray-400">// [1, 2, 3, 4, 5, 6, 7]</div>
                    </div>
                  </div>

                  {/* Lesson 4 */}
                  <div className="border-l-4 border-orange-500 pl-4">
                    <h3 className="text-xl font-semibold mb-2">4. Objects and Destructuring</h3>
                    <p className="text-gray-700 mb-2">
                      Objects store related data together using key-value pairs.
                    </p>
                    <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm">
                      <div className="text-green-400">// Creating an object</div>
                      <div>const person = {`{`}</div>
                      <div>  name: "Alice",</div>
                      <div>  age: 25,</div>
                      <div>  city: "New York"</div>
                      <div>{`}`};</div>
                      <div className="text-green-400 mt-2">// Accessing properties</div>
                      <div>console.log(person.name); // "Alice"</div>
                      <div>console.log(person["age"]); // 25</div>
                      <div className="text-green-400 mt-2">// Destructuring (extract values)</div>
                      <div>const {`{ name, age }`} = person;</div>
                      <div>console.log(name); // "Alice"</div>
                      <div className="text-green-400 mt-2">// Spread operator with objects</div>
                      <div>const updated = {`{ ...person, age: 26 }`};</div>
                    </div>
                  </div>

                  {/* Lesson 5 */}
                  <div className="border-l-4 border-red-500 pl-4">
                    <h3 className="text-xl font-semibold mb-2">5. Conditional Statements</h3>
                    <p className="text-gray-700 mb-2">
                      Control the flow of your program with if/else statements.
                    </p>
                    <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm">
                      <div>const age = 18;</div>
                      <div className="text-green-400 mt-2">// if/else statement</div>
                      <div>if (age &gt;= 18) {`{`}</div>
                      <div>  console.log("Adult");</div>
                      <div>{`}`} else {`{`}</div>
                      <div>  console.log("Minor");</div>
                      <div>{`}`}</div>
                      <div className="text-green-400 mt-2">// Ternary operator (shorthand)</div>
                      <div>const status = age &gt;= 18 ? "Adult" : "Minor";</div>
                      <div className="text-green-400 mt-2">// Comparison operators</div>
                      <div>5 === 5   // true (equal value and type)</div>
                      <div>5 !== 3   // true (not equal)</div>
                      <div>5 &gt; 3    // true (greater than)</div>
                      <div>5 &lt;= 5   // true (less than or equal)</div>
                    </div>
                  </div>

                  {/* Lesson 6 */}
                  <div className="border-l-4 border-blue-500 pl-4">
                    <h3 className="text-xl font-semibold mb-2">6. Event Handling</h3>
                    <p className="text-gray-700 mb-2">
                      Respond to user actions like clicks, typing, and key presses.
                    </p>
                    <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm">
                      <div className="text-green-400">// Click event</div>
                      <div>&lt;button onClick={`{() => alert('Clicked!')}`}&gt;</div>
                      <div>  Click me</div>
                      <div>&lt;/button&gt;</div>
                      <div className="text-green-400 mt-2">// Input change event</div>
                      <div>&lt;input</div>
                      <div>  onChange={`{(e) => console.log(e.target.value)}`}</div>
                      <div>/&gt;</div>
                      <div className="text-green-400 mt-2">// Key press event</div>
                      <div>&lt;input</div>
                      <div>  onKeyPress={`{(e) => {`}</div>
                      <div>    if (e.key === 'Enter') {`{`}</div>
                      <div>      console.log('Enter pressed!');</div>
                      <div>    {`}`}</div>
                      <div>  {`}}`}</div>
                      <div>/&gt;</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Tab 3: JS Concepts */}
          <TabsContent value="concepts">
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Lightbulb className="w-5 h-5 text-yellow-500" />
                    Key JavaScript Concepts
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-indigo-600 mb-1">Immutability</h4>
                    <p className="text-sm text-gray-700">
                      Don't modify data directly. Create new copies instead. This prevents bugs and makes your code predictable.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-green-600 mb-1">Pure Functions</h4>
                    <p className="text-sm text-gray-700">
                      Functions that always return the same output for the same input and don't modify external state.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-purple-600 mb-1">Declarative Programming</h4>
                    <p className="text-sm text-gray-700">
                      Describe what you want, not how to do it. Use map/filter instead of loops when possible.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-orange-600 mb-1">Closures</h4>
                    <p className="text-sm text-gray-700">
                      Functions can access variables from their outer scope, even after the outer function has finished.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Code className="w-5 h-5 text-blue-500" />
                    Best Practices
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-indigo-600 mb-1">Use Meaningful Names</h4>
                    <p className="text-sm text-gray-700">
                      Choose clear, descriptive names for variables and functions. <code className="bg-gray-100 px-1 rounded">getUserById</code> is better than <code className="bg-gray-100 px-1 rounded">get</code>.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-green-600 mb-1">Keep Functions Small</h4>
                    <p className="text-sm text-gray-700">
                      Each function should do one thing well. If a function is too long, break it into smaller functions.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-purple-600 mb-1">Avoid Magic Numbers</h4>
                    <p className="text-sm text-gray-700">
                      Use named constants instead of hardcoded values. <code className="bg-gray-100 px-1 rounded">MAX_ITEMS = 10</code> is clearer than just <code className="bg-gray-100 px-1 rounded">10</code>.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-orange-600 mb-1">Handle Errors</h4>
                    <p className="text-sm text-gray-700">
                      Always validate input and handle edge cases. Check if arrays are empty before accessing them.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg md:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <BookOpen className="w-5 h-5 text-indigo-500" />
                    How This Todo App Works
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-gray-700">
                  <p>
                    <strong className="text-indigo-600">State Management:</strong> We use React's <code className="bg-gray-100 px-1 rounded">useState</code> hook to store our todos array and the new todo input value. When state changes, React automatically re-renders the component.
                  </p>
                  <p>
                    <strong className="text-green-600">Adding Todos:</strong> When you click "Add" or press Enter, the <code className="bg-gray-100 px-1 rounded">addTodo</code> function creates a new todo object with a unique ID (using timestamp), adds it to the array using the spread operator, and clears the input.
                  </p>
                  <p>
                    <strong className="text-purple-600">Toggling Completion:</strong> The <code className="bg-gray-100 px-1 rounded">toggleTodo</code> function uses <code className="bg-gray-100 px-1 rounded">map</code> to create a new array. It finds the todo with matching ID and flips its <code className="bg-gray-100 px-1 rounded">completed</code> status using the NOT operator (<code className="bg-gray-100 px-1 rounded">!</code>).
                  </p>
                  <p>
                    <strong className="text-orange-600">Deleting Todos:</strong> The <code className="bg-gray-100 px-1 rounded">deleteTodo</code> function uses <code className="bg-gray-100 px-1 rounded">filter</code> to create a new array containing all todos except the one with the matching ID.
                  </p>
                  <p>
                    <strong className="text-red-600">Rendering:</strong> We use <code className="bg-gray-100 px-1 rounded">map</code> to loop through the todos array and create a visual element for each one. The <code className="bg-gray-100 px-1 rounded">key</code> prop helps React track which items changed.
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-600 text-sm">
          <p>Built with React, TypeScript, and Tailwind CSS</p>
          <p className="mt-2">Practice by modifying the code and seeing what happens!</p>
        </div>
      </div>
    </div>
  )
}

export default App

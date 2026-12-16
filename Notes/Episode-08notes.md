# ⚛️ React Class-Based Components & Lifecycle Methods

Notes and practical takeaways from learning **Class-Based Components**, React's **Two-Phase Commit Architecture**, and how legacy lifecycle methods map to modern **React Hooks**.

---

## 🤔 Why Learn Class Components Today?

Even though modern React apps are built using **Functional Components and Hooks**, understanding Class Components is essential for three reasons:

1. **Historical Context:** Prior to React 16.8 (2019), Class Components were the *only* way to manage local state (`this.state`) and lifecycle events.
2. **Legacy Codebases:** Many enterprise production applications still contain class-based code that developers need to maintain or migrate.
3. **Frontend Interviews:** Lifecycle execution order and React's internal rendering phases are frequently tested in React technical interviews.

> **Best Practice:** Always write new components as **Functional Components with Hooks**. Keep Class Components in your toolkit for interviews and older codebases.

---

## 🔄 Parent–Child Mounting Lifecycle Order

When a `Parent` component renders a `Child` component, React executes the lifecycle methods in this exact sequence:

```text
1. Parent Constructor
2. Parent Render
   ├── 3. Child Constructor
   ├── 4. Child Render
   └── 5. Child componentDidMount
6. Parent componentDidMount
```

### ⚡ Why Does `Child` Mount Before `Parent`? (React's 2 Phases)

React optimizes DOM manipulation by splitting the mounting process into two distinct phases:

1. **Render Phase (Pure & Fast):**
   * React runs `constructor()` and `render()` for the `Parent`, then recursively runs `constructor()` and `render()` for all `Children` to compute the Virtual DOM diff.
2. **Commit Phase (Batched DOM Updates):**
   * React updates the actual browser DOM in a single batch and triggers `componentDidMount()` bottom-up. A parent cannot be considered "mounted" until all of its children have finished mounting.

> **💡 Multiple Children Optimization:** If a Parent has two children (`Child 1` and `Child 2`), React batches **both** `Child 1 Render` and `Child 2 Render` during the Render Phase first, and then executes `Child 1 componentDidMount` followed by `Child 2 componentDidMount` in the Commit Phase.

---

## 🌐 `componentDidMount()` vs. `useEffect()`

Both serve the same architectural purpose: **rendering the UI immediately first (e.g., a Shimmer/Skeleton screen), and fetching API data right after the component mounts.**

* **Class Component (`componentDidMount`):** Runs once immediately after the initial render.
* **Functional Component (`useEffect`):** Passing an empty dependency array `[]` replicates `componentDidMount`.

### Code Comparison

#### Class Component Approach
```jsx
import React from "react";

class UserClass extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      userInfo: { name: "Loading...", location: "India" },
    };
  }

  async componentDidMount() {
    const data = await fetch("https://github.com");
    const json = await data.json();
    this.setState({ userInfo: json });
  }

  render() {
    const { name, location } = this.state.userInfo;
    return (
      <div className="user-card">
        <h2>Name: {name}</h2>
        <h3>Location: {location}</h3>
      </div>
    );
  }
}

export default UserClass;
```

#### Modern Functional Approach
```jsx
import { useEffect, useState } from "react";

const User = () => {
  const [userInfo, setUserInfo] = useState({ name: "Loading...", location: "India" });

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    const data = await fetch("https://github.com");
    const json = await data.json();
    setUserInfo(json);
  };

  return (
    <div className="user-card">
      <h2>Name: {userInfo.name}</h2>
      <h3>Location: {userInfo.location}</h3>
    </div>
  );
};

export default User;
```

---

## 📊 Lifecycle Cheat Sheet

| Lifecycle Stage | Class Component Method | Functional Component Hook | Common Use Case |
| :--- | :--- | :--- | :--- |
| **Mounting (Birth)** | `constructor()` | `useState()` | Initialize local state |
| **Rendering** | `render()` | Component `return (...)` | Return JSX to build UI |
| **Mounted (First Load)** | `componentDidMount()` | `useEffect(() => {}, [])` | Make initial API calls |
| **Updating (Re-render)** | `componentDidUpdate()` | `useEffect(() => {}, [dep])` | Run side effects when state/props change |
| **Unmounting (Death)** | `componentWillUnmount()` | `useEffect(() => () => {}, [])` | Cleanup timers (`clearInterval`) & listeners |

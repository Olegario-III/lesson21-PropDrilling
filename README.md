# Prop Drilling & Lifting State Up – React Counter App

## Overview
A clean, reusable **counter app** that teaches **Lesson 21: Prop Drilling & Lifting State Up**.  
The count lives in `App.js`, and is **passed down** to two child components:
- `CounterDisplay` → shows the number  
- `CounterButtons` → triggers +1 / –1 / reset  

Perfect for learning how to **share state** between components!

## Features
- Click **+** to increase  
- Click **–** to decrease  
- Click **Reset** to go back to 0  
- State lives **only once** in the parent  
- No duplicate code – pure component reuse  

## Tech Stack
- React + `useState`  
- Component-based architecture  
- Prop drilling (intentional for teaching)  
- CSS via `App.css`

---

## Setup (3 minutes)

```bash
npx create-react-app counter-lesson21
cd counter-lesson21

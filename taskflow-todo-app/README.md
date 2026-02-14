# TaskFlow - Simple To-Do List

A beautiful, modern to-do list web application built with vanilla HTML, CSS, and JavaScript. No frameworks, no dependencies - just clean, efficient code.

![TaskFlow Preview](https://img.shields.io/badge/Version-1.0-blue) ![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- **Add Tasks** - Quickly add tasks with Enter key or click
- **Mark Complete** - Click any task to mark it as done
- **Delete Tasks** - Hover and click the × button to remove tasks
- **Live Statistics** - Track total, completed, and pending tasks
- **Local Storage** - Your tasks persist between sessions
- **Responsive Design** - Works perfectly on desktop and mobile
- **Beautiful UI** - Modern, elegant interface with smooth animations

## 🚀 Live Demo

[View Live Demo](#) <!-- Add your GitHub Pages link here -->

## 📸 Screenshots

![TaskFlow Main View](screenshot.png) <!-- You can add a screenshot later -->

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, animations, flexbox
- **JavaScript (ES6)** - DOM manipulation, localStorage
- **Google Fonts** - Playfair Display & Work Sans

## 📁 Project Structure

```
todo-website/
│
├── index.html          # Main HTML structure
├── style.css           # All styling and animations
├── script.js           # Application logic
└── README.md           # Project documentation
```

## 🎯 How to Use

1. **Add a Task**: Type in the input field and press Enter or click the + button
2. **Complete a Task**: Click on any task to mark it as completed
3. **Delete a Task**: Hover over a task and click the × button
4. **Clear Completed**: Click "Clear Completed" to remove all finished tasks

## 💻 Local Development

### Installation

1. Clone this repository:
```bash
git clone https://github.com/YOUR-USERNAME/todo-website.git
```

2. Navigate to the project folder:
```bash
cd todo-website
```

3. Open `index.html` in your browser:
```bash
# On macOS
open index.html

# On Linux
xdg-open index.html

# On Windows
start index.html
```

Or simply drag and drop `index.html` into your browser.

### Running with Live Server

If you use VS Code, install the "Live Server" extension and:

1. Right-click on `index.html`
2. Select "Open with Live Server"

## 📤 Deployment

### Deploy to GitHub Pages

1. Create a new repository on GitHub
2. Push your code:

```bash
git init
git add .
git commit -m "Initial commit - TaskFlow To-Do App"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/REPO-NAME.git
git push -u origin main
```

3. Go to your repository **Settings** → **Pages**
4. Under "Source", select `main` branch
5. Click **Save**
6. Your site will be live at `https://YOUR-USERNAME.github.io/REPO-NAME/`

### Deploy to Netlify

1. Create a free account at [Netlify](https://netlify.com)
2. Drag and drop your project folder
3. Your site is live instantly!

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

## 🎨 Customization

### Colors

Edit the CSS variables in `style.css`:

```css
:root {
    --primary: #2c3e50;      /* Main dark color */
    --secondary: #e74c3c;    /* Accent color (buttons) */
    --accent: #f39c12;       /* Highlight color */
    --bg-light: #fdfcf8;     /* Light background */
    --bg-dark: #f5f0e8;      /* Darker background */
}
```

### Fonts

Change the fonts by editing the Google Fonts link in `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=YOUR-FONT&display=swap" rel="stylesheet">
```

## 🔧 Future Enhancements

- [ ] Add task categories/tags
- [ ] Priority levels (high, medium, low)
- [ ] Due dates and reminders
- [ ] Search and filter functionality
- [ ] Dark mode toggle
- [ ] Export tasks as JSON/CSV
- [ ] Task editing functionality
- [ ] Drag and drop to reorder

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/improvement`)
3. Make your changes
4. Commit your changes (`git commit -am 'Add new feature'`)
5. Push to the branch (`git push origin feature/improvement`)
6. Create a Pull Request

## 📝 License

This project is licensed under the MIT License - feel free to use it for personal or commercial projects.

## 👤 Author

**Your Name**
- GitHub: [@YOUR-USERNAME](https://github.com/YOUR-USERNAME)
- Website: [your-website.com](https://your-website.com)

## 🙏 Acknowledgments

- Inspired by modern todo applications
- Icons and design influenced by material design principles
- Built with love and vanilla JavaScript ❤️

---

⭐ Star this repository if you find it helpful!

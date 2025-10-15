# Photo Gallery

A responsive photo gallery web application built with React and Tailwind CSS. The app fetches photos from the [Lorem Picsum API](https://picsum.photos/) and displays them in a grid with infinite scrolling. Users can click on a photo to view its details.

## Features

- **Responsive Photo Grid**: Displays photos in a responsive grid layout.
- **Infinite Scroll**: Automatically loads more photos as the user scrolls down.
- **Photo Details View**: Displays full-size photo, author, and description when a photo is clicked.
- **Routing**: Uses React Router for navigation between the photo list and details view.
- **Tailwind CSS**: Styled with Tailwind CSS for a modern and responsive design.

## Demo

Check out the live demo: [GitHub Pages](https://BrianTrac.github.io/photo-gallery)

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/BrianTrac/photo-gallery.git
   cd your-repo-name
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm start
   ```

4. Open your browser and navigate to `http://localhost:3000`.

## Deployment

To deploy the app to GitHub Pages:

1. Build the app:

   ```bash
   npm run build
   ```

2. Deploy to GitHub Pages:

   ```bash
   npm run deploy
   ```

3. The app will be live at `https://BrianTrac.github.io/photo-gallery`.

## Technologies Used

- **React**: JavaScript library for building user interfaces.
- **Tailwind CSS**: Utility-first CSS framework for styling.
- **React Router**: For navigation and routing.
- **Lorem Picsum API**: Provides random placeholder images.

## Folder Structure

```
photo-gallery
├── public
│   └── index.html
├── src
│   ├── components
│   │   ├── PhotoCard.jsx
│   │   ├── PhotoDetail.jsx
│   │   └── PhotoList.jsx
│   ├── styles
│   │   └── index.css
│   ├── App.jsx
│   ├── index.js
│   └── tailwind.config.js
├── package.json
└── README.md
```

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Lorem Picsum](https://picsum.photos/) for the placeholder images.
- [Tailwind CSS](https://tailwindcss.com/) for the styling framework.
- [React](https://reactjs.org/) for the UI library.

---

Feel free to customize this `README.md` file to better suit your project! Replace `your-username` and `your-repo-name` with your actual GitHub username and repository name.

# PDF Viewer Project

## Project Goal
Create a PDF viewer that does not use iframes and works properly on older versions of Firefox browsers.
(Previously removed the iframe version, keeping only the iframe-free implementation)

## Implemented Features

### 1. Iframe-free PDF Viewer (PDFViewer.js)
- Uses PDF.js library to render PDF directly to canvas elements
- Supports Base64 encoded PDF data input
- Provides complete navigation controls:
  - Previous/Next page buttons
  - Direct navigation to specific pages
  - Zoom functionality (zoom in/out)
  - Rotation functionality (rotate left/right)
- Compatibility checks:
  - Browser version detection
  - Friendly prompts for older Firefox versions
- Resource management:
  - Proper cleanup of PDF objects
  - Cancellation of ongoing render tasks
  - Resource release when component unmounts

### 2. Improved User Experience
- Loading state indicators
- Error handling and user-friendly error messages
- Test PDF data generation functionality
- Responsive design

### 3. Technical Implementation Details
- Uses React Hooks for state management
- Utilizes PDF.js API for PDF rendering
- Direct PDF page rendering through canvas elements
- Implements page caching and render optimization

## Compatibility Features
- Supports older Firefox versions (45+)
- Uses modern JavaScript features while maintaining backward compatibility
- Appropriate error handling and fallback mechanisms

## File Structure
- `PDFViewer.js` - PDF Viewer (iframe-free version)
- `test-base64.js` - Test PDF data generator
- `public/pdfjs/` - PDF.js library files (loaded globally via HTML script tags)
- `src/pdfjs/` - Deleted, no longer needed (previously used for module imports)
- `PDFViewerNoIframe.js` - Deleted, no longer needed (renamed to PDFViewer.js)

## Usage
1. Start the application: `npm start`
2. Paste Base64 encoded PDF data in the text box
3. Click the "Load PDF" button
4. Use navigation controls to view the PDF

## Testing
- Includes test PDF data generation functionality
- Sample PDF can be loaded directly for testing

---

# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

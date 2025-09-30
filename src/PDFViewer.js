import React, { useState, useRef, useEffect } from 'react';
import generateTestBase64PDF from './test-base64';

const PDFViewer = () => {
  const [pdfBase64, setPdfBase64] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1.0);
  const [rotation, setRotation] = useState(0); // Add rotation functionality
  const [rendering, setRendering] = useState(false); // Add rendering state
  const canvasRef = useRef(null);
  const pdfRef = useRef(null);
  const renderTaskRef = useRef(null); // Add render task reference

  // Handle Base64 PDF input
  const handleBase64Change = (e) => {
    setPdfBase64(e.target.value);
  };

  // Load test PDF
  const loadTestPDF = () => {
    const testBase64 = generateTestBase64PDF();
    setPdfBase64(`data:application/pdf;base64,${testBase64}`);
  };

  // Validate Base64 format
  const isValidBase64 = (str) => {
    const base64Regex = /^[A-Za-z0-9+/]*={0,2}$/;
    return base64Regex.test(str) && str.length % 4 === 0;
  };

  // Render PDF page
  const renderPage = React.useCallback((pdf, pageNum) => {
    if (!pdf || !canvasRef.current) return;

    // Cancel previous render task (if exists)
    if (renderTaskRef.current) {
      renderTaskRef.current.cancel();
    }

    setRendering(true);

    pdf.getPage(pageNum).then((page) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const context = canvas.getContext('2d');
      const viewport = page.getViewport({ scale, rotation });

      // Set canvas dimensions
      canvas.height = viewport.height;
      canvas.width = viewport.width;

      // Clear canvas
      context.clearRect(0, 0, canvas.width, canvas.height);

      // Render page
      const renderContext = {
        canvasContext: context,
        viewport: viewport
      };

      // Create new render task
      const renderTask = page.render(renderContext);
      renderTaskRef.current = renderTask;

      renderTask.promise.then(() => {
        setRendering(false);
        renderTaskRef.current = null;
      }).catch((reason) => {
        // Rendering cancellation is normal
        if (reason && reason.name === 'RenderingCancelledException') {
          console.log('Rendering cancelled');
        } else {
          console.error('Rendering failed:', reason);
        }
        setRendering(false);
        renderTaskRef.current = null;
      });
    }).catch((error) => {
      console.error('Failed to get page:', error);
      setRendering(false);
    });
  }, [scale, rotation]);

  // Check browser compatibility
  const checkBrowserCompatibility = () => {
    const isFirefox = navigator.userAgent.indexOf('Firefox') !== -1;
    const isOldFirefox = isFirefox && navigator.userAgent.match(/Firefox\/(\d+)/);

    if (isOldFirefox) {
      const version = parseInt(isOldFirefox[1]);
      // Firefox 45+ supports most modern features
      return version >= 45;
    }

    // For other browsers, assume support
    return true;
  };

  // Load PDF
  const loadPDF = () => {
    if (!pdfBase64) {
      setError('Please enter Base64 PDF data');
      return;
    }

    // Check browser compatibility
    if (!checkBrowserCompatibility()) {
      setError('Your browser version is too old to properly display PDFs. Please upgrade to the latest version of Firefox or another modern browser.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Check if data URL prefix is included
      let base64Data = pdfBase64.trim();
      if (base64Data.startsWith('data:application/pdf;base64,')) {
        base64Data = base64Data.replace('data:application/pdf;base64,', '');
      }

      // Validate Base64 format
      if (!isValidBase64(base64Data)) {
        throw new Error('Invalid Base64 format');
      }

      // Decode Base64 data
      const binaryString = atob(base64Data);
      const bytes = new Uint8Array(binaryString.length);
      for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }

      // Use global PDF.js (loaded via script tag in public/index.html)
      if (typeof window !== 'undefined' && window.pdfjsLib) {
        const pdfjsLib = window.pdfjsLib;
        pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdfjs/build/pdf.worker.mjs';

        // Load PDF
        const loadingTask = pdfjsLib.getDocument(bytes);
        loadingTask.promise.then((pdf) => {
          pdfRef.current = pdf;
          setNumPages(pdf.numPages);
          setPageNumber(1);
          renderPage(pdf, 1);
          setIsLoading(false);
        }, (reason) => {
          setError(`Failed to load PDF: ${reason.message}`);
          setIsLoading(false);
        });
      } else {
        setError('PDF.js failed to load properly, please check resource files');
        setIsLoading(false);
      }
    } catch (err) {
      setError(`Error loading PDF: ${err.message}`);
      setIsLoading(false);
    }
  };

  // Page navigation
  const goToPrevPage = () => {
    if (pageNumber <= 1) return;
    setPageNumber(pageNumber - 1);
    if (pdfRef.current) {
      renderPage(pdfRef.current, pageNumber - 1);
    }
  };

  const goToNextPage = () => {
    if (pageNumber >= numPages) return;
    setPageNumber(pageNumber + 1);
    if (pdfRef.current) {
      renderPage(pdfRef.current, pageNumber + 1);
    }
  };

  // Zoom functionality
  const zoomIn = () => {
    setScale(scale + 0.2);
    if (pdfRef.current) {
      renderPage(pdfRef.current, pageNumber);
    }
  };

  const zoomOut = () => {
    if (scale > 0.2) {
      setScale(scale - 0.2);
      if (pdfRef.current) {
        renderPage(pdfRef.current, pageNumber);
      }
    }
  };

  // Rotation functionality
  const rotateLeft = () => {
    setRotation((rotation - 90) % 360);
    if (pdfRef.current) {
      renderPage(pdfRef.current, pageNumber);
    }
  };

  const rotateRight = () => {
    setRotation((rotation + 90) % 360);
    if (pdfRef.current) {
      renderPage(pdfRef.current, pageNumber);
    }
  };

  // Go to specific page
  const goToPage = (pageNum) => {
    if (pageNum >= 1 && pageNum <= numPages) {
      setPageNumber(pageNum);
      if (pdfRef.current) {
        renderPage(pdfRef.current, pageNum);
      }
    }
  };

  // Clear PDF
  const clearPDF = () => {
    setPdfBase64('');
    setError('');
    setNumPages(null);
    setPageNumber(1);
    setScale(1.0);
    setRotation(0);
    setRendering(false);

    // Cancel ongoing render task
    if (renderTaskRef.current) {
      renderTaskRef.current.cancel();
      renderTaskRef.current = null;
    }

    // Clear PDF reference
    pdfRef.current = null;

    // Clear canvas
    const canvas = canvasRef.current;
    if (canvas) {
      const context = canvas.getContext('2d');
      context.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  // Re-render when page changes
  useEffect(() => {
    if (pdfRef.current) {
      renderPage(pdfRef.current, pageNumber);
    }
  }, [scale, pageNumber, rotation, renderPage]);

  // Clean up resources when component unmounts
  useEffect(() => {
    return () => {
      // Cancel ongoing render task
      if (renderTaskRef.current) {
        renderTaskRef.current.cancel();
        renderTaskRef.current = null;
      }
    };
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>PDF.js Base64 PDF Viewer (No Iframe)</h1>
      <p>This viewer supports viewing Base64 PDF files larger than 1MB in older browsers (such as Firefox on Windows 7)</p>

      <div style={{ marginBottom: '20px' }}>
        <textarea
          value={pdfBase64}
          onChange={handleBase64Change}
          placeholder="Paste Base64 PDF data here (can include data:application/pdf;base64, prefix)"
          rows={6}
          cols={80}
          style={{ width: '100%', marginBottom: '10px' }}
        />
        <br />
        <button
          onClick={loadPDF}
          disabled={isLoading}
          style={{
            padding: '10px 20px',
            backgroundColor: '#007cba',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: isLoading ? 'not-allowed' : 'pointer',
            marginRight: '10px'
          }}
        >
          {isLoading ? 'Loading...' : 'Load PDF'}
        </button>
        <button
          onClick={loadTestPDF}
          style={{
            padding: '10px 20px',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            marginRight: '10px'
          }}
        >
          Load Test PDF
        </button>
        <button
          onClick={clearPDF}
          style={{
            padding: '10px 20px',
            backgroundColor: '#ccc',
            color: 'black',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Clear
        </button>
      </div>

      {error && (
        <div style={{
          color: 'red',
          backgroundColor: '#ffe6e6',
          padding: '10px',
          marginBottom: '20px',
          borderRadius: '4px'
        }}>
          Error: {error}
        </div>
      )}

      {numPages && (
        <div style={{ marginBottom: '20px' }}>
          <div>
            <button
              onClick={goToPrevPage}
              disabled={pageNumber <= 1}
              style={{ marginRight: '10px' }}
            >
              Previous
            </button>
            <span>Page {pageNumber} of {numPages}</span>
            <button
              onClick={goToNextPage}
              disabled={pageNumber >= numPages}
              style={{ marginLeft: '10px' }}
            >
              Next
            </button>
            <input
              type="number"
              min="1"
              max={numPages}
              value={pageNumber}
              onChange={(e) => goToPage(parseInt(e.target.value) || 1)}
              style={{ marginLeft: '10px', width: '60px' }}
            />
          </div>
          <div style={{ marginTop: '10px' }}>
            <button onClick={zoomOut} style={{ marginRight: '10px' }}>-</button>
            <span>Zoom: {Math.round(scale * 100)}%</span>
            <button onClick={zoomIn} style={{ marginLeft: '10px' }}>+</button>
            <button onClick={rotateLeft} style={{ marginLeft: '10px' }}>↺</button>
            <button onClick={rotateRight} style={{ marginLeft: '5px' }}>↻</button>
          </div>
        </div>
      )}

      <div style={{ border: '1px solid #ccc', padding: '10px' }}>
        <canvas ref={canvasRef} style={{ border: '1px solid #eee' }} />
      </div>

      {!numPages && !isLoading && (
        <div style={{
          textAlign: 'center',
          padding: '50px',
          border: '1px dashed #ccc',
          color: '#666'
        }}>
          <p>Please enter Base64 PDF data and click "Load PDF" button</p>
          <p>Or click "Load Test PDF" button to use sample PDF</p>
        </div>
      )}
    </div>
  );
};

export default PDFViewer;
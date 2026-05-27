import { useRef, useState, useEffect } from 'react';
import Webcam from 'react-webcam';
import * as cocoSsd from '@tensorflow-models/coco-ssd';
import '@tensorflow/tfjs';

// Map COCO-SSD object names → waste category and disposal tips
const wasteMap = {
  'bottle': { type: 'Plastic', recyclable: true, tip: 'Rinse and place in recycling bin.' },
  'wine glass': { type: 'Glass', recyclable: true, tip: 'Rinse and recycle in glass bin.' },
  'cup': { type: 'Paper / Plastic', recyclable: true, tip: 'Check if paper or plastic; rinse.' },
  'cell phone': { type: 'E‑Waste', recyclable: false, tip: 'Take to e‑waste collection center.' },
  'laptop': { type: 'E‑Waste', recyclable: false, tip: 'Take to e‑waste collection center.' },
  'keyboard': { type: 'E‑Waste', recyclable: false, tip: 'Take to e‑waste collection center.' },
  'book': { type: 'Paper', recyclable: true, tip: 'Donate or recycle with mixed paper.' },
  'banana': { type: 'Food Waste', recyclable: false, tip: 'Compost or dispose in green bin.' },
  'apple': { type: 'Food Waste', recyclable: false, tip: 'Compost or dispose in green bin.' },
  'pizza': { type: 'Food Waste', recyclable: false, tip: 'Compost or dispose in green bin.' },
  'plastic bag': { type: 'Plastic', recyclable: true, tip: 'Recycle at a plastic bag drop-off (not curbside).' },
  'newspaper': { type: 'Paper', recyclable: true, tip: 'Recycle with paper. Remove any plastic wrap.' },
  'cardboard': { type: 'Cardboard', recyclable: true, tip: 'Flatten and recycle.' },
  'tin can': { type: 'Metal', recyclable: true, tip: 'Rinse and recycle.' },
  'sports ball': { type: 'Rubber/Leather', recyclable: false, tip: 'Donate if usable; otherwise landfill.' },
  'bicycle': { type: 'Metal', recyclable: true, tip: 'Donate or scrap metal recycling.' },
  'person': { type: 'Human', recyclable: false, tip: 'You are awesome, not waste! 😄 Try scanning an object.' },
  'default': { type: 'Unknown', recyclable: false, tip: 'Check local guidelines.' },
};

const Scanner = () => {
  const webcamRef = useRef(null);
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [model, setModel] = useState(null);
  const [modelLoading, setModelLoading] = useState(true);

  // Load the COCO-SSD model once
  useEffect(() => {
    const loadModel = async () => {
      try {
        const loadedModel = await cocoSsd.load();
        setModel(loadedModel);
        setModelLoading(false);
      } catch (error) {
        console.error('Failed to load AI model', error);
        setModelLoading(false);
      }
    };
    loadModel();
  }, []);

  // Capture a photo from webcam
  const capture = () => {
    const screenshot = webcamRef.current.getScreenshot();
    setImage(screenshot);
    classifyImage(screenshot);
  };

  // Run AI on the captured image
  const classifyImage = async (base64Image) => {
    if (!model) return;
    setLoading(true);

    // Convert base64 image to an HTML image element
    const img = new Image();
    img.src = base64Image;
    img.onload = async () => {
      // COCO-SSD detects objects
      const predictions = await model.detect(img);
      if (predictions.length > 0) {
        // Take the first detected object (highest confidence)
        const top = predictions[0];
        const className = top.class.toLowerCase();
        const wasteInfo = wasteMap[className] || wasteMap['default'];
        setResult({
          object: className,
          confidence: Math.round(top.score * 100),
          type: wasteInfo.type,
          recyclable: wasteInfo.recyclable,
          tip: wasteInfo.tip,
        });
      } else {
        setResult({
          object: 'nothing',
          confidence: 0,
          type: '-',
          recyclable: false,
          tip: 'No waste detected. Try a clearer photo.',
        });
      }
      setLoading(false);
    };
  };

  return (
    <div className="p-4 max-w-lg mx-auto">
      <h2 className="text-3xl font-bold text-green-700 mb-4">📸 AI Waste Scanner</h2>

      {modelLoading && <p className="text-gray-500">Loading AI model… please wait.</p>}

      {!modelLoading && (
        <>
          <Webcam
            audio={false}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            videoConstraints={{ facingMode: 'environment' }}
            className="rounded shadow w-full"
          />
          <button
            onClick={capture}
            className="mt-3 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
          >
            📷 Scan Waste
          </button>
        </>
      )}

      {image && <img src={image} alt="captured" className="mt-4 rounded shadow w-full" />}

      {loading && <p className="mt-2 text-blue-600">Analyzing…</p>}

      {result && (
        <div className={`mt-4 p-4 rounded text-white ${result.recyclable ? 'bg-green-500' : result.object === 'nothing' ? 'bg-gray-500' : 'bg-red-500'}`}>
          <p className="text-xl font-bold capitalize">{result.object}</p>
          {result.object !== 'nothing' && (
            <>
              <p className="text-sm">Confidence: {result.confidence}%</p>
              <p className="mt-1">Type: {result.type} | {result.recyclable ? '♻️ Recyclable' : '🗑️ Not Recyclable'}</p>
              <p className="mt-2 text-sm font-medium">{result.tip}</p>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default Scanner;
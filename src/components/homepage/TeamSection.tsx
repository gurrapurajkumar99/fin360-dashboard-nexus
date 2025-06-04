
import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Linkedin, Twitter, Mail } from 'lucide-react';

// Background removal utility functions
const removeBackground = async (imageElement: HTMLImageElement): Promise<Blob> => {
  try {
    console.log('Starting background removal process...');
    const { pipeline, env } = await import('@huggingface/transformers');
    
    // Configure transformers.js
    env.allowLocalModels = false;
    env.useBrowserCache = false;
    
    const segmenter = await pipeline('image-segmentation', 'Xenova/segformer-b0-finetuned-ade-512-512', {
      device: 'webgpu',
    });
    
    // Convert HTMLImageElement to canvas
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    if (!ctx) throw new Error('Could not get canvas context');
    
    canvas.width = imageElement.naturalWidth;
    canvas.height = imageElement.naturalHeight;
    ctx.drawImage(imageElement, 0, 0);
    
    // Get image data as base64
    const imageData = canvas.toDataURL('image/jpeg', 0.8);
    console.log('Image converted to base64');
    
    // Process the image with the segmentation model
    console.log('Processing with segmentation model...');
    const result = await segmenter(imageData);
    
    if (!result || !Array.isArray(result) || result.length === 0 || !result[0].mask) {
      throw new Error('Invalid segmentation result');
    }
    
    // Create a new canvas for the masked image
    const outputCanvas = document.createElement('canvas');
    outputCanvas.width = canvas.width;
    outputCanvas.height = canvas.height;
    const outputCtx = outputCanvas.getContext('2d');
    
    if (!outputCtx) throw new Error('Could not get output canvas context');
    
    // Draw original image
    outputCtx.drawImage(canvas, 0, 0);
    
    // Apply the mask
    const outputImageData = outputCtx.getImageData(0, 0, outputCanvas.width, outputCanvas.height);
    const data = outputImageData.data;
    
    // Apply inverted mask to alpha channel
    for (let i = 0; i < result[0].mask.data.length; i++) {
      const alpha = Math.round((1 - result[0].mask.data[i]) * 255);
      data[i * 4 + 3] = alpha;
    }
    
    outputCtx.putImageData(outputImageData, 0, 0);
    console.log('Mask applied successfully');
    
    // Convert canvas to blob
    return new Promise((resolve, reject) => {
      outputCanvas.toBlob(
        (blob) => {
          if (blob) {
            console.log('Successfully created final blob');
            resolve(blob);
          } else {
            reject(new Error('Failed to create blob'));
          }
        },
        'image/png',
        1.0
      );
    });
  } catch (error) {
    console.error('Error removing background:', error);
    throw error;
  }
};

const loadImage = (src: string): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.crossOrigin = 'anonymous';
    img.src = src;
  });
};

export const TeamSection = () => {
  const [processedImageUrl, setProcessedImageUrl] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const originalImageUrl = '/lovable-uploads/c2748477-6c90-4e22-b7c0-3569eed06a6f.png';

  useEffect(() => {
    const processImage = async () => {
      try {
        setIsProcessing(true);
        console.log('Loading image for background removal...');
        
        const imageElement = await loadImage(originalImageUrl);
        const processedBlob = await removeBackground(imageElement);
        const processedUrl = URL.createObjectURL(processedBlob);
        
        setProcessedImageUrl(processedUrl);
        console.log('Background removal completed successfully');
      } catch (error) {
        console.error('Failed to process image:', error);
        // Fallback to original image
        setProcessedImageUrl(originalImageUrl);
      } finally {
        setIsProcessing(false);
      }
    };

    processImage();

    // Cleanup
    return () => {
      if (processedImageUrl && processedImageUrl.startsWith('blob:')) {
        URL.revokeObjectURL(processedImageUrl);
      }
    };
  }, []);

  return (
    <section className="py-12 md:py-16 lg:py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 md:mb-6 text-gray-900">
              Meet the Founder
            </h2>
            <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
              Driven by a vision to democratize financial services for every Indian, regardless of their language or location.
            </p>
          </div>

          {/* Founder Card */}
          <div className="flex justify-center">
            <Card className="max-w-md w-full hover:shadow-lg transition-all duration-300 bg-white">
              <CardContent className="p-6 md:p-8 text-center">
                <div className="mb-6">
                  {isProcessing ? (
                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-full mx-auto bg-gray-200 animate-pulse flex items-center justify-center border-4 border-emerald-500">
                      <span className="text-sm text-gray-500">Processing...</span>
                    </div>
                  ) : (
                    <img 
                      src={processedImageUrl || originalImageUrl}
                      alt="Raj Kumar Gurrapu - CEO & Founder" 
                      className="w-24 h-24 md:w-32 md:h-32 rounded-full mx-auto object-cover border-4 border-emerald-500 shadow-lg"
                    />
                  )}
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                  Raj Kumar Gurrapu
                </h3>
                <p className="text-emerald-600 font-semibold mb-4 text-base md:text-lg">
                  CEO & Founder
                </p>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
                  Passionate about building technology solutions that solve real problems for millions of Indians. 
                  With a vision to make financial services accessible to every Indian in their preferred language.
                </p>
                
                {/* Vision Statement */}
                <div className="bg-emerald-50 rounded-lg p-4 mb-6">
                  <p className="text-emerald-800 text-sm md:text-base font-medium italic">
                    "My mission is to empower 500M+ Indians with financial freedom through technology that speaks their language."
                  </p>
                </div>

                {/* Contact Links */}
                <div className="flex justify-center space-x-4">
                  <a 
                    href="mailto:founder@fin360.in" 
                    className="p-2 bg-emerald-100 text-emerald-600 rounded-full hover:bg-emerald-200 transition-colors"
                    title="Email"
                  >
                    <Mail className="h-5 w-5" />
                  </a>
                  <a 
                    href="#" 
                    className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 transition-colors"
                    title="LinkedIn"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a 
                    href="#" 
                    className="p-2 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors"
                    title="Twitter"
                  >
                    <Twitter className="h-5 w-5" />
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Additional Info */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full">
              <span className="text-sm md:text-base font-medium">
                Building the future of financial inclusion in India
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

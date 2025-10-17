'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProgressEntry {
  id: string;
  date: string;
  skinCondition: number;
  notes: string;
  productsUsed: string[];
  photoUrl?: string;
}

interface AddProgressEntryProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (entry: ProgressEntry) => void;
}

export default function AddProgressEntry({ isOpen, onClose, onSave }: AddProgressEntryProps) {
  const [skinCondition, setSkinCondition] = useState(3);
  const [notes, setNotes] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [photoFile, setPhotoFile] = useState<File | null>(null);

  const commonProducts = [
    'Cleanser', 'Toner', 'Serum', 'Moisturizer', 'Sunscreen', 
    'Face Mask', 'Exfoliant', 'Eye Cream', 'Spot Treatment'
  ];

  const handleSave = () => {
    const entry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      skinCondition,
      notes,
      productsUsed: selectedProducts,
      photoUrl: photoFile ? URL.createObjectURL(photoFile) : undefined
    };

    onSave(entry);
    
    // Reset form
    setSkinCondition(3);
    setNotes('');
    setSelectedProducts([]);
    setPhotoFile(null);
    onClose();
  };

  const toggleProduct = (product: string) => {
    setSelectedProducts(prev => 
      prev.includes(product) 
        ? prev.filter(p => p !== product)
        : [...prev, product]
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={onClose}
          >
            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-lg backdrop-blur-xl bg-gradient-to-br from-gray-900/90 to-purple-900/90 border border-white/20 rounded-3xl p-6 max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Log Progress</h2>
                <button
                  onClick={onClose}
                  className="w-8 h-8 bg-gray-700/50 hover:bg-gray-600/50 rounded-xl flex items-center justify-center text-gray-300 hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6">
                {/* Photo Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    📸 Progress Photo (Optional)
                  </label>
                  <div className="border-2 border-dashed border-gray-600 rounded-2xl p-6 text-center hover:border-pink-400/50 transition-colors">
                    {photoFile ? (
                      <div className="space-y-3">
                        <img 
                          src={URL.createObjectURL(photoFile)}
                          alt="Preview"
                          className="w-24 h-24 rounded-xl object-cover mx-auto"
                        />
                        <button
                          onClick={() => setPhotoFile(null)}
                          className="text-sm text-red-400 hover:text-red-300"
                        >
                          Remove Photo
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="text-4xl mb-2">📷</div>
                        <div className="text-gray-300 mb-2">Upload a photo</div>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => e.target.files && setPhotoFile(e.target.files[0])}
                          className="hidden"
                          id="photo-upload"
                        />
                        <label
                          htmlFor="photo-upload"
                          className="inline-block px-4 py-2 bg-pink-500/20 text-pink-300 rounded-lg cursor-pointer hover:bg-pink-500/30 transition-colors"
                        >
                          Choose File
                        </label>
                      </>
                    )}
                  </div>
                </div>

                {/* Skin Condition Rating */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    ⭐ How is your skin today? ({skinCondition}/5)
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <button
                        key={rating}
                        onClick={() => setSkinCondition(rating)}
                        className={`w-12 h-12 rounded-xl font-bold transition-all ${
                          rating <= skinCondition
                            ? 'bg-gradient-to-br from-pink-400 to-pink-500 text-white shadow-lg'
                            : 'bg-gray-700/50 text-gray-400 hover:bg-gray-600/50'
                        }`}
                      >
                        {rating}
                      </button>
                    ))}
                  </div>
                  <div className="text-xs text-gray-400 mt-2">
                    1 = Very Bad, 3 = Average, 5 = Excellent
                  </div>
                </div>

                {/* Products Used */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    🧴 Products Used Today
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {commonProducts.map((product) => (
                      <button
                        key={product}
                        onClick={() => toggleProduct(product)}
                        className={`p-3 rounded-xl text-sm font-medium transition-all ${
                          selectedProducts.includes(product)
                            ? 'bg-gradient-to-r from-pink-500/30 to-purple-500/30 text-white border border-pink-400/50'
                            : 'bg-gray-700/30 text-gray-300 border border-gray-600/50 hover:border-gray-500/50'
                        }`}
                      >
                        {product}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    📝 Notes (Optional)
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="How does your skin feel? Any improvements or concerns?"
                    className="w-full h-24 bg-gray-800/50 border border-gray-600 rounded-xl p-3 text-white placeholder-gray-400 focus:border-pink-400 focus:outline-none resize-none"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <button
                    onClick={onClose}
                    className="flex-1 py-3 bg-gray-700/50 text-gray-300 rounded-xl font-medium hover:bg-gray-600/50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className="flex-1 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-pink-500/25 transition-all"
                  >
                    Save Entry
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
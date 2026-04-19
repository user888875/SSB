import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Music, 
  ArrowLeft, 
  Link as LinkIcon, 
  Upload, 
  CheckCircle,
  CreditCard,
  Lock,
  Sparkles,
  Disc3
} from 'lucide-react';

const GENRES = [
  'Pop', 'Hip-Hop', 'R&B', 'Electronic', 'House', 'Techno', 'Rock', 
  'Indie', 'Latin', 'Reggaeton', 'Jazz', 'Classical', 'Country', 'Metal', 'Folk'
];

export default function NewCampaign() {
  const { currentUser, packages, setCurrentPage, addCampaign } = useApp();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    trackUrl: '',
    trackName: '',
    genre: '',
    packageId: '',
    coverArt: null as File | null
  });
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiry: '',
    cvc: '',
    name: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const selectedPackage = packages.find(p => p.id === formData.packageId);

  const validateSpotifyUrl = (url: string) => {
    return url.includes('spotify.com/track/') || url.includes('spotify.com/album/');
  };

  const handleNext = () => {
    if (step === 1 && formData.trackUrl && formData.trackName && formData.genre) {
      setStep(2);
    } else if (step === 2 && formData.packageId) {
      if (selectedPackage?.price === 0) {
        handlePayment();
      } else {
        setStep(3);
      }
    }
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Create campaign
    addCampaign({
      artistId: currentUser?.id || '',
      artistName: currentUser?.name || '',
      artistEmail: currentUser?.email || '',
      trackUrl: formData.trackUrl,
      trackName: formData.trackName,
      genre: formData.genre,
      packageId: formData.packageId,
      packageName: selectedPackage?.name || '',
      price: selectedPackage?.price || 0,
      status: 'submitted',
      estimatedStreams: selectedPackage?.estimatedStreams || '',
      progress: 0,
      paymentStatus: 'paid'
    });

    setIsProcessing(false);
    setIsComplete(true);
  };

  if (isComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
        <div className="w-full max-w-md text-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">Campaign Created!</h1>
          <p className="text-slate-400 mb-8">
            Your campaign for "{formData.trackName}" has been submitted successfully. 
            Our team will review and begin processing within 24 hours.
          </p>
          <button 
            onClick={() => setCurrentPage('artist-dashboard')}
            className="w-full py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-cyan-600 transition-all"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800/50">
        <div className="max-w-4xl mx-auto flex items-center justify-between px-4 h-16">
          <button 
            onClick={() => step > 1 ? setStep(step - 1) : setCurrentPage('artist-dashboard')}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
              <Music className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-white">New Campaign</span>
          </div>
          <div className="w-16" />
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 lg:p-8">
        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-12">
          {[1, 2, 3].map((s, index) => (
            <div key={s} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                s <= step 
                  ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white' 
                  : 'bg-slate-800 text-slate-500'
              }`}>
                {s < step ? <CheckCircle className="w-5 h-5" /> : s}
              </div>
              {index < 2 && (
                <div className={`w-24 h-1 mx-2 rounded ${
                  s < step ? 'bg-gradient-to-r from-emerald-500 to-cyan-500' : 'bg-slate-800'
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Track Details */}
        {step === 1 && (
          <div className="space-y-8">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-white mb-2">Submit Your Track</h1>
              <p className="text-slate-400">Enter your Spotify track details</p>
            </div>

            <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Spotify Track URL *
                </label>
                <div className="relative">
                  <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input
                    type="url"
                    value={formData.trackUrl}
                    onChange={(e) => setFormData(prev => ({ ...prev, trackUrl: e.target.value }))}
                    className="w-full pl-10 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    placeholder="https://open.spotify.com/track/..."
                    required
                  />
                </div>
                {formData.trackUrl && !validateSpotifyUrl(formData.trackUrl) && (
                  <p className="mt-2 text-sm text-yellow-400">Please enter a valid Spotify track URL</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Track Name *
                </label>
                <input
                  type="text"
                  value={formData.trackName}
                  onChange={(e) => setFormData(prev => ({ ...prev, trackName: e.target.value }))}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="Enter your track name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Primary Genre *
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {GENRES.map(genre => (
                    <button
                      key={genre}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, genre }))}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        formData.genre === genre
                          ? 'bg-emerald-500 text-white'
                          : 'bg-slate-900/50 text-slate-400 border border-slate-700 hover:border-emerald-500/50'
                      }`}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Cover Artwork (optional)
                </label>
                <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 text-center hover:border-emerald-500/50 transition-colors cursor-pointer">
                  <Upload className="w-10 h-10 text-slate-500 mx-auto mb-3" />
                  <p className="text-slate-400 mb-1">Drop your cover art here or click to browse</p>
                  <p className="text-slate-500 text-sm">PNG, JPG up to 10MB</p>
                  <input type="file" className="hidden" accept="image/*" />
                </div>
              </div>
            </div>

            <button
              onClick={handleNext}
              disabled={!formData.trackUrl || !formData.trackName || !formData.genre}
              className="w-full py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-cyan-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue to Package Selection
            </button>
          </div>
        )}

        {/* Step 2: Package Selection */}
        {step === 2 && (
          <div className="space-y-8">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-white mb-2">Choose Your Package</h1>
              <p className="text-slate-400">Select a campaign tier that fits your goals</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {packages.map(pkg => (
                <button
                  key={pkg.id}
                  onClick={() => setFormData(prev => ({ ...prev, packageId: pkg.id }))}
                  className={`relative p-6 rounded-2xl text-left transition-all ${
                    formData.packageId === pkg.id
                      ? 'bg-gradient-to-b from-emerald-500/10 to-cyan-500/10 border-2 border-emerald-500'
                      : 'bg-slate-800/50 border border-slate-700/50 hover:border-emerald-500/50'
                  }`}
                >
                  {pkg.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full text-white text-xs font-semibold flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      Popular
                    </div>
                  )}
                  <h3 className="text-xl font-bold text-white mb-2">{pkg.name}</h3>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-3xl font-bold text-white">${pkg.price}</span>
                    <span className="text-slate-400">/campaign</span>
                  </div>
                  <p className="text-emerald-400 font-medium mb-4">{pkg.estimatedStreams} streams</p>
                  <ul className="space-y-2">
                    {pkg.features.slice(0, 4).map((feature, index) => (
                      <li key={index} className="flex items-start gap-2 text-slate-400 text-sm">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  {formData.packageId === pkg.id && (
                    <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>

            <button
              onClick={handleNext}
              disabled={!formData.packageId || isProcessing}
              className="w-full py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-cyan-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing 
                ? 'Processing...' 
                : selectedPackage?.price === 0 
                ? 'Activate Free Campaign' 
                : 'Continue to Payment'}
            </button>
          </div>
        )}

        {/* Step 3: Payment */}
        {step === 3 && (
          <div className="space-y-8">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-white mb-2">Complete Payment</h1>
              <p className="text-slate-400">Secure checkout powered by Stripe</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Payment Form */}
              <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 p-6 space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <CreditCard className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Card Payment</h3>
                    <p className="text-sm text-slate-400">All transactions are secure and encrypted</p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Card Number</label>
                  <input
                    type="text"
                    value={paymentData.cardNumber}
                    onChange={(e) => setPaymentData(prev => ({ ...prev, cardNumber: e.target.value }))}
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    placeholder="4242 4242 4242 4242"
                    maxLength={19}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Expiry</label>
                    <input
                      type="text"
                      value={paymentData.expiry}
                      onChange={(e) => setPaymentData(prev => ({ ...prev, expiry: e.target.value }))}
                      className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      placeholder="MM/YY"
                      maxLength={5}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">CVC</label>
                    <input
                      type="text"
                      value={paymentData.cvc}
                      onChange={(e) => setPaymentData(prev => ({ ...prev, cvc: e.target.value }))}
                      className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      placeholder="123"
                      maxLength={3}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Cardholder Name</label>
                  <input
                    type="text"
                    value={paymentData.name}
                    onChange={(e) => setPaymentData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    placeholder="John Doe"
                  />
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Lock className="w-4 h-4" />
                  <span>Your payment info is secure and encrypted</span>
                </div>
              </div>

              {/* Order Summary */}
              <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 p-6">
                <h3 className="font-semibold text-white mb-6">Order Summary</h3>
                
                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center">
                      <Disc3 className="w-8 h-8 text-slate-500" />
                    </div>
                    <div>
                      <h4 className="font-medium text-white">{formData.trackName}</h4>
                      <p className="text-sm text-slate-400">{formData.genre}</p>
                    </div>
                  </div>

                  <div className="border-t border-slate-700/50 pt-4">
                    <div className="flex justify-between text-slate-400 mb-2">
                      <span>Package</span>
                      <span className="text-white">{selectedPackage?.name}</span>
                    </div>
                    <div className="flex justify-between text-slate-400 mb-2">
                      <span>Estimated Streams</span>
                      <span className="text-white">{selectedPackage?.estimatedStreams}</span>
                    </div>
                    <div className="flex justify-between text-slate-400 mb-2">
                      <span>Delivery Time</span>
                      <span className="text-white">
                        {selectedPackage?.id === 'starter' ? '14 days' : 
                         selectedPackage?.id === 'growth' ? '21 days' : '30 days'}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-slate-700/50 pt-4">
                    <div className="flex justify-between text-lg">
                      <span className="font-semibold text-white">Total</span>
                      <span className="font-bold text-white">${selectedPackage?.price}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handlePayment}
                  disabled={isProcessing || !paymentData.cardNumber || !paymentData.expiry || !paymentData.cvc || !paymentData.name}
                  className="w-full py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-cyan-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <>
                      <Disc3 className="w-5 h-5 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Lock className="w-5 h-5" />
                      Pay ${selectedPackage?.price}
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-slate-500 mt-4">
                  By completing this purchase, you agree to our Terms of Service
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

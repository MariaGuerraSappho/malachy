export class AudioAnalyzer {
    constructor() {
        this.audioContext = null;
        this.analyser = null;
        this.microphone = null;
        this.dataArray = null;
        this.bufferLength = null;
        this.isActive = false;

        // Analysis state
        this.currentLoudness = 0;
        this.currentNoisiness = 0;
        this.onsetDensity = 0;

        // Onset detection
        this.previousLoudness = 0;
        this.onsetHistory = [];
        this.onsetThreshold = 0.15;
        
        // Pitch tracking
        this.pitchStabilityHistory = [];
        this.lastPitchTime = 0;
    }

    async init() {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.analyser = this.audioContext.createAnalyser();
            this.analyser.fftSize = 2048;
            this.analyser.smoothingTimeConstant = 0.8;

            this.bufferLength = this.analyser.frequencyBinCount;
            this.dataArray = new Uint8Array(this.bufferLength);

            this.microphone = this.audioContext.createMediaStreamSource(stream);
            this.microphone.connect(this.analyser);

            this.isActive = true;
            this.analyze();

            return true;
        } catch (error) {
            console.error('Microphone access denied:', error);
            return false;
        }
    }

    analyze() {
        if (!this.isActive) return;

        this.analyser.getByteFrequencyData(this.dataArray);

        // Calculate loudness (RMS)
        let sum = 0;
        for (let i = 0; i < this.bufferLength; i++) {
            const normalized = this.dataArray[i] / 255;
            sum += normalized * normalized;
        }
        this.currentLoudness = Math.sqrt(sum / this.bufferLength);

        // Calculate spectral flatness (noisiness)
        let geometricMean = 0;
        let arithmeticMean = 0;
        let count = 0;
        
        for (let i = 1; i < this.bufferLength; i++) {
            if (this.dataArray[i] > 0) {
                geometricMean += Math.log(this.dataArray[i]);
                arithmeticMean += this.dataArray[i];
                count++;
            }
        }
        
        if (count > 0) {
            geometricMean = Math.exp(geometricMean / count);
            arithmeticMean = arithmeticMean / count;
            this.currentNoisiness = arithmeticMean > 0 ? geometricMean / arithmeticMean : 0;
        } else {
            this.currentNoisiness = 0;
        }

        // Detect onsets (rapid transients)
        const loudnessChange = this.currentLoudness - this.previousLoudness;
        if (loudnessChange > this.onsetThreshold) {
            this.onsetHistory.push(Date.now());
        }
        this.previousLoudness = this.currentLoudness;

        // Calculate onset density (onsets in last 2 seconds)
        const now = Date.now();
        this.onsetHistory = this.onsetHistory.filter(t => now - t < 2000);
        this.onsetDensity = this.onsetHistory.length / 2;
        
        // Track pitch stability
        const peakIndex = this.findPeakFrequency();
        if (peakIndex > 0 && this.currentLoudness > 0.1) {
            this.pitchStabilityHistory.push({ time: now, peak: peakIndex });
            this.pitchStabilityHistory = this.pitchStabilityHistory.filter(p => now - p.time < 500);
        } else {
            this.pitchStabilityHistory = [];
        }

        requestAnimationFrame(() => this.analyze());
    }
    
    findPeakFrequency() {
        let maxVal = 0;
        let maxIndex = 0;
        for (let i = 0; i < this.bufferLength; i++) {
            if (this.dataArray[i] > maxVal) {
                maxVal = this.dataArray[i];
                maxIndex = i;
            }
        }
        return maxIndex;
    }

    getLoudness() {
        return this.currentLoudness;
    }

    getNoisiness() {
        return this.currentNoisiness;
    }

    getOnsetDensity() {
        return this.onsetDensity;
    }
    
    // Clear state detection based on thresholds
    isQuiet() {
        return this.currentLoudness < 0.15;
    }
    
    isMedium() {
        return this.currentLoudness >= 0.15 && this.currentLoudness < 0.4;
    }
    
    isLoud() {
        return this.currentLoudness >= 0.4;
    }
    
    isSilence() {
        return this.currentLoudness < 0.05;
    }
    
    isNoisy() {
        return this.currentNoisiness < 0.3 || this.onsetDensity > 4;
    }
    
    isTonal() {
        if (this.pitchStabilityHistory.length < 3) return false;
        
        const peaks = this.pitchStabilityHistory.map(p => p.peak);
        const avgPeak = peaks.reduce((a, b) => a + b, 0) / peaks.length;
        const variance = peaks.reduce((sum, p) => sum + Math.pow(p - avgPeak, 2), 0) / peaks.length;
        
        return variance < 10 && this.currentLoudness > 0.1;
    }
    
    isDissonant() {
        if (this.pitchStabilityHistory.length < 2) return false;
        
        const peaks = this.pitchStabilityHistory.map(p => p.peak);
        const avgPeak = peaks.reduce((a, b) => a + b, 0) / peaks.length;
        const variance = peaks.reduce((sum, p) => sum + Math.pow(p - avgPeak, 2), 0) / peaks.length;
        
        return variance > 15 && this.currentLoudness > 0.2;
    }

    destroy() {
        this.isActive = false;
        if (this.microphone) {
            this.microphone.disconnect();
        }
        if (this.audioContext) {
            this.audioContext.close();
        }
    }
}
import { AIBackground, MatrixRain, PulsingOrbs } from "./ai-background";
import { AdvancedNeuralNetwork, FloatingGeometry, CodeRain, AIWaveform } from "./advanced-ai-effects";
import { FloatingClouds, AnimatedGridDots, SmoothWaves, TechCircuits, ParallaxShapes } from "./beesolver-animations";

export function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16 ai-background">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-nexus-bg via-nexus-surface to-nexus-bg"></div>
      
      {/* AI Background Animations */}
      <AIBackground />
      <PulsingOrbs />
      <MatrixRain />
      <AdvancedNeuralNetwork />
      <FloatingGeometry />
      <CodeRain />
      <AIWaveform />
      
      {/* Beesolver-inspired Animations */}
      <FloatingClouds />
      <AnimatedGridDots />
      <SmoothWaves />
      <TechCircuits />
      <ParallaxShapes />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="animate-fade-in">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-nexus-text">
            Engineering Global
            <span className="gradient-text"> Digital Disruption</span>
            <br />
            with AI-Native Solutions
          </h1>
          <p className="text-lg md:text-xl text-nexus-text-light mb-8 max-w-3xl mx-auto leading-relaxed">
            We are a cutting-edge software development company specializing in AI-driven solutions, mobile applications, and digital transformation. Our mission is to craft intelligent digital experiences that drive business growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="neumorphism-button text-nexus-primary px-8 py-4 rounded-xl font-semibold"
            >
              Start Your Project
            </button>
            <button
              onClick={() => document.getElementById("showcase")?.scrollIntoView({ behavior: "smooth" })}
              className="neumorphism-button text-nexus-text px-8 py-4 rounded-xl font-semibold"
            >
              View Our Work
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 animate-slide-up">
          <div className="neumorphism p-6 rounded-xl text-center">
            <div className="text-3xl md:text-4xl font-bold text-nexus-primary">150+</div>
            <div className="text-sm text-nexus-text-light mt-2">Projects Delivered</div>
          </div>
          <div className="neumorphism p-6 rounded-xl text-center">
            <div className="text-3xl md:text-4xl font-bold text-nexus-primary">50+</div>
            <div className="text-sm text-nexus-text-light mt-2">Happy Clients</div>
          </div>
          <div className="neumorphism p-6 rounded-xl text-center">
            <div className="text-3xl md:text-4xl font-bold text-nexus-primary">25+</div>
            <div className="text-sm text-nexus-text-light mt-2">AI Models Deployed</div>
          </div>
          <div className="neumorphism p-6 rounded-xl text-center">
            <div className="text-3xl md:text-4xl font-bold text-nexus-primary">5+</div>
            <div className="text-sm text-nexus-text-light mt-2">Years Experience</div>
          </div>
        </div>
      </div>
    </section>
  );
}

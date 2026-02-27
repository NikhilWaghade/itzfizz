import Hero from "./components/Hero";

function App() {
  return (
    <main className="bg-[#080810]">
      {/* Premium scroll-driven hero section */}
      <Hero />

      {/* Extra scroll space – 200vh – lets you test the scroll animations */}
      <div className="scroll-spacer">
        <p className="scroll-spacer-text">Scroll to explore</p>
      </div>
    </main>
  );
}

export default App;

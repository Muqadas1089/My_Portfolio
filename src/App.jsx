
import Background from './common/bg'
import Navbar from './common/navbar'
import Footer from './common/footer'
import Home from './components/home'

function App() {
  return (
    <>
      <Background />

      <div className="relative z-10">
        <Navbar />

        <main className="min-h-screen pt-10">
          <Home />
        </main>

        <Footer />
      </div>
    </>
  )
}

export default App

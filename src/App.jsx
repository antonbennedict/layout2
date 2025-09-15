import './App.css'

function App() {
  return (
    <div className="container">

      <div className="section top">
        <div className="box peach" />
        <div className="box nested-red">
          <div className="half pink" />
          <div className="half pink" />
        </div>
        <div className="box peach" />
      </div>


      <div className="section middle">
        <div className="box large pink" />
        <div className="stacked">
          <div className="box pink" />
          <div className="box pink" />
        </div>
      </div>


      <div className="section bottom">
        <div className="box purple" />
        <div className="box peach" />
        <div className="box peach" />
        <div className="box purple" />
      </div>
    </div>
  )
}

export default App

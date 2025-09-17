import { useState } from 'react'
import logoReact from './assets/react.svg'
import logoVite from '/vite.svg'
import './App.css'

function MyLayout() {

  return (
    <>
      <div className="mainWrapper">
        <header className="topHeader">
          <div className="topHeaderInner">
            <div className="headerBoxOne"></div>
            <div className="headerBoxTwoContainer">
              <div className="headerBoxTwo"></div>
              <div className="headerBoxTwo"></div>
            </div>
            <div className="headerBoxOne"></div>
          </div>
        </header>

        <main className="mainContentWrapper">
          <div className="mainContentBox"></div>
          <div className="sidebarWrapper">
            <div className="sidebarBox"></div>
            <div className="sidebarBox"></div>
          </div>
        </main>

        <footer className="bottomFooter">
          <div className="bottomFooterInner">
            <div className="footerBoxOne"></div>
            <div className="footerBoxTwo"></div>
            <div className="footerBoxTwo"></div>
            <div className="footerBoxOne"></div>
          </div>
        </footer>
      </div>
    </>
  )
}

export default MyLayout
import './App.css'

function HeaderBoxTwo(props) {
  return <div className="headerBoxTwo">{props.text}</div>;
}


function FooterBoxTwo(props) {
  return <div className="footerBoxTwo">{props.text}
  </div>;
  
}

function MyLayout() {
  return (
    <div className="mainWrapper">
      <header className="topHeader">
        <div className="topHeaderInner">
          <div className="headerBoxOne"></div>
          <div className="headerBoxTwoContainer">
            <HeaderBoxTwo text="Anton Bennedict" />
            <HeaderBoxTwo text="Lulu" />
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
          <FooterBoxTwo text="C-PCIT9" />
          <FooterBoxTwo text="IT3A" />

          <div className="footerBoxOne"></div>
        </div>
      </footer>
    </div>
  );
}

export default MyLayout;

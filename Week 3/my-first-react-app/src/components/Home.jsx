function Header({children}){
    return(
        <header className="app-header">
            {children}
        </header>
    );
}

function Sidebar({children}) {
    return(
        <aside className="sidebar">
            {children}
        </aside>
    );
}

function MainContent({children}){
    return(
        <main className="main-content">
            {children}
        </main>
    );
}


const Home: React.FC = () =>{
    return(
            <div>
                <header className="bg-primary text-white text-center py-5 mt-5">
                    <div className="container">
                    <h1 className="display-4">Welcome to MyApp</h1>
                    <p className="lead">
                        A simple home page built with React + Bootstrap 5.
                    </p>
                    </div>
                </header>

                <div className="container my-5" style={{minHeight:"348px"}}>
                </div>

                <footer className="bg-dark text-white text-center py-3 fixed">
                    <p className="mb-0">&copy; 2025 MyApp. All rights reserved.</p>
                </footer>
                </div>
    )
}
export default Home;
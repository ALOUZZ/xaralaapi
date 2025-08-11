

export const Navbar = () => {
    return(
    <nav className="fixed top-0 left-0 w-full  items-center justify-between flex gap-4 pr-4 pl-4 shadow 
    bg-white bg-opacity-80 backdrop-blur-md z-50">
        <h1><img src="/téléchargement.png" alt="logo-xarala" className="w-[150px]" /></h1>
        <a href="#formations" className="m-4">Formations
            <select name="" id="">
                <option value="#"></option>
            </select>
        </a>
        <a href="#ressources" className="m-4">Ressources
            <select name="" id="">
                <option value="#"></option>
            </select>
        </a>
        <a href="#communication" className="m-4">Communication</a>
        <a href="#dashboard" className="ml-auto">
            <button className="rounded-2xl  bg-[] p-2">Dashboard</button></a>
    </nav>
    );
}
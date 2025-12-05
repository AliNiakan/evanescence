import './Navbar.css'
import '../styles/global.css'

const Navbar = () => {
    const navItems = [
        { name: 'Home', link: '#' },
        { name: 'About', link: '#about' },
        { name: 'Albums', link: '#albums' },
    ]
    return (
        <div className='navbar'>
            <div className='nav-items-container'>
                {navItems.map((i) => (
                    <a key={i.name} href={i.link} className='nav-item a-link'>
                        {i.name}
                    </a>
                ))}
            </div>
        </div>
    )
}

export default Navbar
import React from 'react';
import Link from './Link';


const navigationData = [
  {
    "id": 1,
    "name": "Dashboard",
    "path": "/dashboard"
  },
  {
    "id": 2,
    "name": "Profile",
    "path": "/profile"
  },
  {
    "id": 3,
    "name": "Settings",
    "path": "/settings"
  },
  {
    "id": 4,
    "name": "Notifications",
    "path": "/notifications"
  },
  {
    "id": 5,
    "name": "Support",
    "path": "/support"
  }
]

const Navbar = () => {
    return (
        <nav>
            {/* method: 2 */}
           <ul className='flex '>
             {
                navigationData.map(route => <Link key={route.id} route={route}></Link>)
            }
           </ul>

            {/* method: 1 */}
            {/* <ul className='flex'>
                {
                    // navigationData.map(route => <li className='mr-[20px]'><a href={route.path}>{route.name}</a></li>)
                }
            </ul> */}
            {/* <ul className='flex'>
                <li className='mr-[20px]'>Home</li>
                <li className='mr-[20px]'>About</li>
                <li className='mr-[20px]'>Blog</li>
            </ul> */}
        </nav>
    );
};

export default Navbar;
import { IconType } from "react-icons"
import { AiFillFileText } from "react-icons/ai"
import { FaChartBar, FaChartLine, FaChartPie, FaGamepad } from "react-icons/fa"
import { FaStopwatch } from "react-icons/fa6"
import { IoIosPeople } from "react-icons/io"
import { RiCoupon3Fill, RiDashboardFill, RiShoppingBag3Fill } from "react-icons/ri"
import { Link, useLocation, Location } from "react-router-dom"


const AdminSidebar = () => {

    const location = useLocation();
    return (
        <aside>
            <h2>Logo</h2>
            <DivOne location={location}/>
            <DivTwo location={location}/>
            <DivThree location={location} />
        </aside>
    )
}

interface LiProps {
    url: string;
    text: string;
    location: Location;
    Icon: IconType
}

const DivOne = ({ location }: { location: Location }) => (
    <div>
        <h5>Dashboard</h5>
        <ul>
            <Li url="/admin/dashboard" text="Dashboard" Icon={RiDashboardFill} location={location} />
            <Li url="/admin/product" text="Products" Icon={RiShoppingBag3Fill} location={location} />
            <Li url="/admin/customer" text="Customer" Icon={IoIosPeople} location={location} />
            <Li url="/admin/transaction" text="Transaction" Icon={AiFillFileText} location={location} />
        </ul>
    </div>
)

const DivTwo = ({ location }: { location: Location }) => (
    <div>
        <h5>Charts</h5>
        <ul>
            <Li url="/admin/chart/bar" text="Bar" Icon={FaChartBar} location={location} />
            <Li url="/admin/chart/pie" text="Pie" Icon={FaChartPie} location={location} />
            <Li url="/admin/chart/line" text="Line" Icon={FaChartLine} location={location} />
        </ul>
    </div>
)

const DivThree = ({ location }: { location: Location }) => (
    <div>
        <h5>Apps</h5>
        <ul>
            <Li url="/admin/app/stopwatch" text="Stopwatch" Icon={FaStopwatch} location={location} />
            <Li url="/admin/app/cupon" text="Cupon" Icon={RiCoupon3Fill} location={location} />
            <Li url="/admin/app/toss" text="Toss" Icon={FaGamepad} location={location} />
        </ul>
    </div>
)

const Li = ({ url, text, location, Icon }: LiProps) => (
    <li style={{ backgroundColor: location.pathname.includes(url) ? "whitesmoke" : "white" }}>
        <Link style={{ color: location.pathname.includes(url) ? "rgb(0, 115, 255)" : "black" }}
            to={url}>
            <Icon />
            {text}
        </Link>
    </li>
)

export default AdminSidebar

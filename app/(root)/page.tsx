import HeaderBox from "@/components/HeaderBox";
import TotalBalanceBox from "@/components/TotalBalanceBox";
import Rightsidebar from "@/components/Rightsidebar";
const Home = () => {
    const loggedIn = {firstname : 'Harsh',lastname : 'Rajput',email :'harshrajput20030101@gmail.com'};
    return (
        <section className="home">
            <div className="home-content">
                <header className="home-header">
                    <HeaderBox
                    type="greeting"
                    title="Welcome"
                    user={loggedIn?.firstname ||'Guest'}
                    subtext="Access and manage your account and transaction "
                    />
                    <TotalBalanceBox
                    accounts={[]}
                    totalBanks={1}
                    totalCurrentBalance={12003.35}
                    />
                </header>
            </div>
            <Rightsidebar
            user={loggedIn}
            transaction={[]}
            banks={[{},{}]}
            />
        </section>
    )
}
export default Home

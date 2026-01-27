'use client'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";


ChartJS.register(ArcElement, Tooltip, Legend);



const Doghnutchart = ({accounts}:DoughnutChartProps) => {
const data={
    datasets: [
        {
            label: "Bank",
            data:[12300,3500,3500],
            backgroundColor:['#155d27','#1a7431','#208b3a']
        }
    ],
    labels:['Bank 1', 'Bank 2', 'Bank 3'],
}
    return (
        <Doughnut data={data}
        options={{
            cutout:'60%',
            responsive: true,
            maintainAspectRatio: false,
            plugins:{
            legend:{
            display:false}
            }
        }}/>
    )
}
export default Doghnutchart

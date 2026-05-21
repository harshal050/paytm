import { useState } from "react"

export default function Deposit(){
    const [amout , setamout] = useState<Number>(0);
    function DepositHandler(){
        
    }
    return <>
        <h1>Deposit</h1>
        <div>
            <input onChange={(e)=> setamout(Number(e.target.value))} type="text" placeholder="amout"/>
            <select>
                <option>hdfc</option>
                <option>sbi</option>
            </select>
            <button onClick={DepositHandler}>Deposit</button>
        </div>
    </>
}
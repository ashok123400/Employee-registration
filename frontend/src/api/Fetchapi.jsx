import React, { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import List1 from '../List1'
import { useLocation } from 'react-router-dom';

const Fetchapi = () => {

      const [fetchdata,setFetchdata]=useState([])
        const [fetcherror,setFetcherror] = useState('')
        const location = useLocation()
        const getdata =async () =>{
            try{
            const response=await axios.get('http://localhost:3500/users')
            setFetchdata(response.data)
            setFetcherror(null)
            }
            catch (err){
            setFetcherror(err.message)
            setFetchdata([])
            }
        };

    useEffect(() => {
        

        getdata();


    },[location])

  return (
    <div>
      <List1 userdetail={fetchdata} />
    </div>
  )
}

export default Fetchapi

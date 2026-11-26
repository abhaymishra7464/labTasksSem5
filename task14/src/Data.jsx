import React from 'react'

const Data = ({data}) => {
  return (
    <div>
        {
            data.map((item , index)=>(
                <div key = {index}>

                    <h1>Name : {item.name}</h1>
                    <h1>Email: {item.email}</h1>


                </div>
            ))
        }

    </div>

  )
}

export default Data
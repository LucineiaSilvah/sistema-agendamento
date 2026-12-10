'use client'

import { useState } from "react"

export default function Header() {



 

  // console.log(formatData)
  return (
    <div className="flex flex-row gap-20 justify-between border-b text-white border-b-white px-8 py-4 w-full">
       <div className="w-16 h-10 rounded-md border border-white">
        -
       </div>
       <div>
        <h1 className="text-2xl">Lançamentos (vendas a pagar)</h1>
       <span>{}</span>
       </div>
       <button className="p-4 border border-yellow-500 rounded-md">+ novo Lançamento</button>
       <button className="p-4 border border-yellow-500 rounded-md">- dar Baixa</button>
    </div>
  )
}

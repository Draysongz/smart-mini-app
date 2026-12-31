// import { BsThreeDotsVertical } from "react-icons/bs";
import { useState } from "react"
import Navbar from "../components/Navbar"

// import Technology from "../components/Technology"
import Lifestyle from "../components/Lifestyle"
// import Business from "../components/Business"
import { useRealtimeUserData } from "../hooks/useUserData"
import { Flex } from "@chakra-ui/react"
// import { useSearchParams } from "react-router-dom";

interface BoostProps {
  userId: number | undefined
  name: string | null
}

const tabs = ["Technology", "Lifestyle", "Business"]

const Boost = ({ userId, name }: BoostProps) => {
  const { userData } = useRealtimeUserData(userId, name)
  const [activeTab, setActiveTab] = useState(0)

  return (
    <Flex>


{/* 
  {activeTab == 0 && <Technology userId={userId} name={name} />} */}
 {activeTab == 1 && <Lifestyle userId={userId} name={name} />}
    </Flex>



  
  )
}

export default Boost



{/*  cards
    
     
      {activeTab == 2 && <Business userId={userId} name={name} />} */}
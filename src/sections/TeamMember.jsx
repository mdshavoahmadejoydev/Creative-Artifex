import React from 'react'
import ceoImg from '../assets/TeamMemberImgs/ceoImg.png'
import Title from '../components/Title'
import P from '../components/P'
import Container from '../components/Container'
import Flex from '../components/Flex'
import TeamMemberCard from '../components/TeamMemberCard'
import Schedule from '../components/Schedule'
import { useNavigate } from 'react-router-dom'

const TeamMember = () => {

  let navigate = useNavigate();

  let teamsArr = [
    {
      img: ceoImg,
      name: "MD S Joy",
      prof: "Founder & CEO",
      profTop: "Founder & CEO",
    },
    {
      img: ceoImg,
      name: "MD S Joy",
      prof: "Founder & CEO",
      profTop: "Founder & CEO",
    },
    {
      img: ceoImg,
      name: "MD S Joy",
      prof: "Founder & CEO",
      profTop: "Founder & CEO",
    },
    {
      img: ceoImg,
      name: "MD S Joy",
      prof: "Founder & CEO",
      profTop: "Founder & CEO",
    },
    {
      img: ceoImg,
      name: "MD S Joy",
      prof: "Founder & CEO",
      profTop: "Founder & CEO",
    },
    {
      img: ceoImg,
      name: "MD S Joy",
      prof: "Founder & CEO",
      profTop: "Founder & CEO",
    },
    {
      img: ceoImg,
      name: "MD S Joy",
      prof: "Founder & CEO",
      profTop: "Founder & CEO",
    },
    {
      img: ceoImg,
      name: "MD S Joy",
      prof: "Founder & CEO",
      profTop: "Founder & CVO",
    },
  ]

  return (
    <section className='py-4 sm:py-6 lg:py-45 overflow-x-hidden'>
      <Title text={`Our Team Of experts`} className={`text-center`}/>
      <P text={`Over many years of work, we have built a very successful history in our area of expertise.`} className={`mx-auto px-3.5 sm:px-5 w-screen  text-center mt-3 mb-3 lg:mb-[40px]`}/>
      <Container>
        <Flex className={`w-screen lg:w-full flex-wrap justify-center gap-x-2 lg:gap-x-14 gap-y-1.5 lg:gap-y-8`}>
          
          {
            teamsArr.map((item) => (
              <TeamMemberCard  src={item.img} name={item.name} prof={item.prof} proftop={item.profTop} />
            ))
          }
          
        </Flex>
        <Flex className={`w-screen lg:w-full justify-center`}>
          <Schedule onClick={() => setTimeout(() => {
            navigate("/team")
          }, 150) } text={`View more`}  className={`mt-3 sm:mt-6 lg:mt-10 bg-seagreen border-2 border-white hover:border-light-aqua duration-200`} />         
        </Flex>
      </Container>
    </section>
  )
}

export default TeamMember
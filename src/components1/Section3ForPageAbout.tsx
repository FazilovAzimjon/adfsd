import image from '../assets/Frame 877.png'
import image1 from '../assets/Frame 874.png'
import image2 from '../assets/Frame 875.png'
import image3 from '../assets/Frame 876.png'
const Section3ForPageAbout = () => {
  const team = [
    {
      id: 1,
      img: image1,
      name: 'Tom Cruise',
      position: 'Founder & Chairman',
    },
    {
      id: 2,
      img: image2,
      name: 'Emma Watson',
      position: 'Managing Director',
      image: 'ЗДЕСЬ_ТВОЙ_ИМПОРТ_2'
    },
    {
      id: 3,
      img: image3,
      name: 'Will Smith',
      position: 'Product Designer',
      image: 'ЗДЕСЬ_ТВОЙ_ИМПОРТ_3'
    }
  ]

  return (
    <div className="max-w-[1350px] mx-auto px-4 py-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        {team.map((member) => (
          <div key={member.id} className="flex flex-col">
            <div className="bg-[#F5F5F5] rounded-sm pt-8 px-8 mb-6 flex justify-center items-end h-[430px] overflow-hidden">
              <img
                src={member.img}
                alt={member.name}
                className="max-h-full object-contain"
              />
            </div>
            <h3 className="text-3xl font-medium tracking-wider mb-2">{member.name}</h3>
            <p className="text-sm mb-4">{member.position}</p>
            <div className="flex gap-4">
              <img src={image} alt="" />
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-3 mt-10">
        <div className="w-3 h-3 rounded-full bg-gray-300"></div>
        <div className="w-3 h-3 rounded-full bg-gray-300"></div>
        <div className="w-3 h-3 rounded-full bg-[#DB4444] border-2 border-gray-400 p-[1px] box-content"></div>
        <div className="w-3 h-3 rounded-full bg-gray-300"></div>
        <div className="w-3 h-3 rounded-full bg-gray-300"></div>
      </div>
    </div>
  )
}

export default Section3ForPageAbout
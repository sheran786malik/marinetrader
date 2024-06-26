import Skeleton from "react-loading-skeleton";



const HeaderProfile = (props) => {


    return(
    
    
        <div className='hidden sm:block'>
            <p className='text-[#151D48] items-center font-semibold text-left flex gap-2'>
              <span className='min-w-20'>
                {props.user_name || <Skeleton />}
              </span>
              {/* <FaChevronDown size={12} />  */}
            </p>
            <span className='text-[#737791] text-sm capitalize'>
              {props.seller_type || <Skeleton />}
            </span>
          </div>

    )


}

export default HeaderProfile;
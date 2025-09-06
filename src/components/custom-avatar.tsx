import React from 'react'
import { Avatar as AntdAvatar } from 'antd'
const CustomAvatar = ({name,style, ...rest}: Props) => {
  return (
   <AntdAvatar
      alt={'avatar'}
      size='small'
      style={{ 
        backgroundColor: 'lightblue', 
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontSize: '1.5em',
        fontWeight: 'bold',
        cursor: 'pointer',
        border: 'none',
      
      }}

    >
      {name}
   </AntdAvatar>
  )
}

export default CustomAvatar

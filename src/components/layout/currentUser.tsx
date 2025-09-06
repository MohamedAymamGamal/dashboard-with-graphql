import { Popover, Avatar,Button } from "antd"
import CustomAvatar from "../custom-avatar"
import { useGetIdentity } from "@refinedev/core"
import { User } from "../../graphql/schema.types"

const CurrentUser = () => {
  const {data:user} = useGetIdentity<User>()
  return (
    <>
      <Popover
        placement="bottom"
        trigger="click"
        overlayInnerStyle={{ padding: 0 }}
        overlayStyle={{ zIndex: 9999 }}

      
      >
       <CustomAvatar name='' />
      </Popover>
    </>
  )
}

export default CurrentUser

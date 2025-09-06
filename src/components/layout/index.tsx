import { Header, ThemedLayoutV2, ThemedTitleV2 } from "@refinedev/antd"

const layout = ({children}:React.PropsWithChildren) => {
  return (
    <div>
      <ThemedLayoutV2
        Header={Header}
        Title={(titleProps)=> <ThemedTitleV2 {...titleProps} text="Refine"/>}
      >{children}

      </ThemedLayoutV2>
    </div>
  )
}

export default layout

/**
 * UniApp 基本类型定义文件
 * 适用于未安装依赖的环境
 */

// 基础类型定义
type AnyObject = Record<string, any>

type Nullable<T> = T | null | undefined

type DeepPartial<T> = T extends Function
  ? T
  : T extends Array<infer U>
  ? DeepPartial<U>[]
  : T extends ReadonlyArray<infer U>
  ? ReadonlyArray<DeepPartial<U>>
  : T extends object
  ? { [K in keyof T]?: DeepPartial<T[K]> }
  : T

// Vue相关类型声明
interface VueInstance {
  $data: AnyObject
  $props: AnyObject
  $refs: AnyObject
  $options: AnyObject
  $parent: VueInstance | null
  $root: VueInstance
  $children: VueInstance[]
  $el: Element | null
  $slots: AnyObject
  $scopedSlots: AnyObject
  $attrs: AnyObject
  $listeners: AnyObject
  $watch(expOrFn: string | Function, cb: Function, options?: AnyObject): Function
  $set(target: object | Array<any>, key: string | number, value: any): any
  $delete(target: object | Array<any>, key: string | number): void
  $on(event: string | string[], fn: Function): VueInstance
  $once(event: string | string[], fn: Function): VueInstance
  $off(event?: string | string[], fn?: Function): VueInstance
  $emit(event: string, ...args: any[]): VueInstance
  $mount(elementOrSelector?: Element | string): VueInstance
  $forceUpdate(): void
  $nextTick(callback?: Function): Promise<void>
  $destroy(): void
}

// 简化的Vue接口
declare interface Vue extends VueInstance {
  // 组件定义
  data?: () => AnyObject
  props?: AnyObject
  computed?: AnyObject
  watch?: AnyObject
  methods?: AnyObject
  beforeCreate?: () => void
  created?: () => void
  beforeMount?: () => void
  mounted?: () => void
  beforeUpdate?: () => void
  updated?: () => void
  beforeDestroy?: () => void
  destroyed?: () => void
  activated?: () => void
  deactivated?: () => void
  errorCaptured?: (err: Error, vm: Vue, info: string) => boolean | void
}

// 简化的Vue模块定义
declare module 'vue' {
  const Vue: {
    new (options?: AnyObject): Vue
    version: string
    extend(options?: AnyObject): any
    nextTick(callback?: Function): Promise<void>
    set(target: object | Array<any>, key: string | number, value: any): any
    delete(target: object | Array<any>, key: string | number): void
    directive(id: string, definition?: AnyObject): any
    filter(id: string, definition?: Function): any
    component(id: string, definition?: AnyObject): any
    use(plugin: any, options?: any): any
    mixin(mixin: AnyObject): any
    compile(template: string): AnyObject
  }
  export default Vue
}

// UniApp全局API声明
declare interface Uni {
  // 界面交互
  showToast(options: {
    title: string
    icon?: 'success' | 'loading' | 'none'
    image?: string
    duration?: number
    mask?: boolean
    success?: () => void
    fail?: () => void
    complete?: () => void
  }): void
  showModal(options: {
    title?: string
    content?: string
    showCancel?: boolean
    cancelText?: string
    cancelColor?: string
    confirmText?: string
    confirmColor?: string
    editable?: boolean
    placeholderText?: string
    success?: (res: {
      confirm: boolean
      cancel?: boolean
      content?: string
    }) => void
    fail?: () => void
    complete?: () => void
  }): void
  showActionSheet(options: {
    itemList: string[]
    itemColor?: string
    success?: (res: {
      tapIndex: number
    }) => void
    fail?: () => void
    complete?: () => void
  }): void
  showLoading(options?: {
    title?: string
    mask?: boolean
  }): void
  hideLoading(): void
  showNavigationBarLoading(): void
  hideNavigationBarLoading(): void
  setNavigationBarTitle(options: {
    title: string
  }): void
  setNavigationBarColor(options: {
    frontColor: string
    backgroundColor: string
    animation?: {
      duration?: number
      timingFunc?: string
    }
  }): void

  // 导航
  navigateTo(options: {
    url: string
    success?: () => void
    fail?: () => void
    complete?: () => void
  }): void
  navigateBack(options?: {
    delta?: number
    success?: () => void
    fail?: () => void
    complete?: () => void
  }): void
  redirectTo(options: {
    url: string
    success?: () => void
    fail?: () => void
    complete?: () => void
  }): void
  reLaunch(options: {
    url: string
    success?: () => void
    fail?: () => void
    complete?: () => void
  }): void
  switchTab(options: {
    url: string
    success?: () => void
    fail?: () => void
    complete?: () => void
  }): void

  // 网络请求
  request(options: {
    url: string
    data?: AnyObject
    header?: AnyObject
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'CONNECT' | 'HEAD' | 'OPTIONS' | 'TRACE'
    dataType?: string
    responseType?: string
    success?: (res: {
      data: any
      statusCode: number
      header: AnyObject
    }) => void
    fail?: () => void
    complete?: () => void
  }): void
  uploadFile(options: {
    url: string
    filePath: string
    name: string
    header?: AnyObject
    formData?: AnyObject
    success?: (res: {
      data: string
      statusCode: number
    }) => void
    fail?: () => void
    complete?: () => void
  }): void
  downloadFile(options: {
    url: string
    header?: AnyObject
    success?: (res: {
      tempFilePath: string
      statusCode: number
    }) => void
    fail?: () => void
    complete?: () => void
  }): void

  // 存储
  setStorage(options: {
    key: string
    data: any
    success?: () => void
    fail?: () => void
    complete?: () => void
  }): void
  getStorage(options: {
    key: string
    success?: (res: {
      data: any
    }) => void
    fail?: () => void
    complete?: () => void
  }): void
  removeStorage(options: {
    key: string
    success?: () => void
    fail?: () => void
    complete?: () => void
  }): void
  clearStorage(): void

  // 系统信息
  getSystemInfo(options?: {
    success?: (res: AnyObject) => void
    fail?: () => void
    complete?: () => void
  }): void
  getNetworkType(options?: {
    success?: (res: {
      networkType: string
    }) => void
    fail?: () => void
    complete?: () => void
  }): void

  // 其他常用API
  onNetworkStatusChange(callback: (res: {
    isConnected: boolean
    networkType: string
  }) => void): void
  getLocation(options?: {
    type?: string
    altitude?: boolean
    accuracy?: string
    success?: (res: {
      latitude: number
      longitude: number
    }) => void
    fail?: () => void
    complete?: () => void
  }): void
  openLocation(options: {
    latitude: number
    longitude: number
    name?: string
    address?: string
    scale?: number
    success?: () => void
    fail?: () => void
    complete?: () => void
  }): void
}

// 全局变量声明
declare const uni: Uni

declare const App: (options: AnyObject) => void

declare const Page: (options: AnyObject) => void

declare const Component: (options: AnyObject) => void

declare interface Window {
  uni?: Uni
  Vue?: any
}

// 简化的类型定义
type Ref<T = any> = T

type ComputedRef<T = any> = T

type MaybeRef<T = any> = T | Ref<T>

type AppInstance = VueInstance

type PageInstance = VueInstance

type ComponentInstance = VueInstance

// 确保TypeScript编译器识别这些声明
export {}
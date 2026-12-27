
interface IApirespone<T>{
    success : boolean
    statusCode : number
    message : string
    data : T
    errors?: any [] | undefined
}

class ApiResponse<T> implements IApirespone<T>{
  public success : boolean;
  public statusCode: number 
  public message: string
  public data: T
  public errors?: any[] | undefined

  constructor(statusCode : number , message : string = "Sucsess" , data : T , errors?: any[] | undefined) {
    this.statusCode = statusCode
    this.success = statusCode < 400
    this.message = message
    this.data = data
    this.errors = errors
  }
}

export default ApiResponse
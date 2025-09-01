export const logger = (serviceName: string, message: string, data?: object) => {
  console.debug(`${serviceName} > : ${message}`, JSON.stringify(data, null, 2))
}

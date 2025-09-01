export const isNodeEnvironment = (env: string): env is 'local' | 'dev' | 'preview' | 'prod' => {
  return ['local', 'dev', 'preview', 'prod'].includes(env)
}

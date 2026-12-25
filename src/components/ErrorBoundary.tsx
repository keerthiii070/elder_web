import { Component, type ErrorInfo, type ReactNode } from 'react'
import { AlertTriangle, RefreshCw } from 'lucide-react'
import { Button, Card, CardContent } from './ui'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  message: string
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message }
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('ElderEase UI ErrorBoundary caught:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen bg-canvas flex items-center justify-center p-6">
          <Card className="max-w-md w-full text-center">
            <CardContent className="space-y-4 py-8">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emergency-50 text-emergency-600">
                <AlertTriangle className="h-7 w-7" />
              </div>
              <div className="space-y-1.5">
                <h1 className="text-xl font-bold text-brand-900">Something went wrong</h1>
                <p className="text-sm text-ink-muted">
                  {this.state.message || 'An unexpected interface error occurred.'}
                </p>
              </div>
              <Button
                leftIcon={<RefreshCw className="h-4 w-4" />}
                onClick={() => window.location.assign('/dashboard')}
              >
                Return to Dashboard
              </Button>
            </CardContent>
          </Card>
        </main>
      )
    }

    return this.props.children
  }
}

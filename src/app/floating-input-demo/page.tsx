import { FloatingLabelInput } from "@/components/ui/floating-label-input"

export default function FloatingInputDemo() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2">Floating Label Input Demo</h1>
          <p className="text-muted-foreground">
            A custom component that mimics the floating label animation from Editor.js
          </p>
        </div>

        <div className="bg-card border rounded-lg p-6">
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2">Floating Label Inputs with Pill Labels</h2>
            <p className="text-muted-foreground">
              These inputs feature beautifully designed pill-style labels that float up when focused or when they contain text, inspired by Kibo UI design.
            </p>
          </div>

          <div className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <FloatingLabelInput
                  label="First Name"
                  placeholder="Enter your first name"
                  defaultValue=""
                />
              </div>

              <div>
                <FloatingLabelInput
                  label="Last Name"
                  placeholder="Enter your last name"
                  defaultValue="Doe"
                />
              </div>

              <div>
                <FloatingLabelInput
                  label="Email Address"
                  type="email"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <FloatingLabelInput
                  label="Phone Number"
                  type="tel"
                  placeholder="Enter your phone number"
                />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Error States</h3>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <FloatingLabelInput
                    label="Required Field"
                    placeholder="This field is required"
                    error="This field is required"
                  />
                </div>

                <div>
                  <FloatingLabelInput
                    label="Invalid Email"
                    type="email"
                    placeholder="Enter a valid email"
                    defaultValue="invalid-email"
                    error="Please enter a valid email address"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Multiline Inputs</h3>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <FloatingLabelInput
                    label="Short Message"
                    placeholder="Enter a short message"
                    multiline={true}
                    rows={3}
                  />
                </div>
                <div>
                  <FloatingLabelInput
                    label="Detailed Description"
                    placeholder="Enter detailed description"
                    multiline={true}
                    rows={5}
                    defaultValue="This is a multiline textarea with a floating label that demonstrates the red border error state functionality."
                  />
                </div>
              </div>
              
              <div>
                <FloatingLabelInput
                  label="Message with Error"
                  placeholder="This field has an error"
                  multiline={true}
                  rows={4}
                  error="This message is too long and contains inappropriate content"
                  defaultValue="This textarea shows the red border error state"
                />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Disabled State</h3>
              <FloatingLabelInput
                label="Disabled Input"
                placeholder="This input is disabled"
                disabled
                multiline={true}
                rows={3}
                defaultValue="Disabled multiline content that cannot be edited"
              />
            </div>
          </div>
        </div>

        <div className="bg-card border rounded-lg p-6">
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2">Usage</h2>
            <p className="text-muted-foreground">
              How to use the FloatingLabelInput component
            </p>
          </div>
            <pre className="bg-muted p-4 rounded-md text-sm overflow-x-auto">
{`import { FloatingLabelInput } from "@/components/ui/floating-label-input"

// Single line input
<FloatingLabelInput
  label="Your Label"
  placeholder="Placeholder text"
/>

// Multiline textarea
<FloatingLabelInput
  label="Message"
  placeholder="Enter your message"
  multiline={true}
  rows={4}
/>

// With error state (red border)
<FloatingLabelInput
  label="Email"
  error="Invalid email address"
/>

// Multiline with error (red border)
<FloatingLabelInput
  label="Description"
  multiline={true}
  rows={5}
  error="Description is required"
/>`}
            </pre>
        </div>
      </div>
    </div>
  )
}

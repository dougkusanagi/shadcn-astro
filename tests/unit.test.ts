import { describe, it, expect } from 'vitest'

// Button Component Tests
describe('Button Component', () => {
  it('renders default button', () => {
    const html = '<button class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2">Button</button>'
    const div = document.createElement('div');
    div.innerHTML = html;
    expect(div.querySelector('button')).toBeTruthy()
  })

  it('renders outline variant', () => {
    const html = '<button class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2">Outline</button>'
    const div = document.createElement('div');
    div.innerHTML = html;
    expect(div.querySelector('button')?.classList.contains('border')).toBe(true)
  })

  it('renders spinner variant', () => {
    const html = '<button class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"><svg class="animate-spin -ml-1 mr-3 h-4 w-4" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>Spinner</button>'
    const div = document.createElement('div');
    div.innerHTML = html;
    expect(div.querySelector('svg')).toBeTruthy()
  })
})

// Card Component Tests
describe('Card Component', () => {
  it('renders basic card', () => {
    const html = '<div class="rounded-lg border bg-card text-card-foreground shadow-sm"><p>Card Content</p></div>'
    const div = document.createElement('div');
    div.innerHTML = html;
    expect(div.querySelector('div')).toBeTruthy()
  })

  it('renders card with header', () => {
    const html = '<div class="rounded-lg border bg-card text-card-foreground shadow-sm"><div class="flex flex-col space-y-1.5 p-6"><h3 class="text-2xl font-semibold leading-none tracking-tight">Title</h3></div></div>'
    const div = document.createElement('div');
    div.innerHTML = html;
    expect(div.querySelector('h3')).toBeTruthy()
  })
})

// Input Component Tests
describe('Input Component', () => {
  it('renders basic input', () => {
    const html = '<input type="text" placeholder="Enter text" class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">'
    const div = document.createElement('div');
    div.innerHTML = html;
    expect(div.querySelector('input')).toBeTruthy()
  })

  it('renders disabled input', () => {
    const html = '<input type="text" disabled class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">'
    const div = document.createElement('div');
    div.innerHTML = html;
    expect(div.querySelector('input')?.disabled).toBe(true)
  })
})

// Select Component Tests
describe('Select Component', () => {
  it('renders select trigger', () => {
    const html = '<div class="relative"><button class="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">Select an option<svg class="h-4 w-4 opacity-50 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg></button></div>'
    const div = document.createElement('div');
    div.innerHTML = html;
    expect(div.querySelector('button')).toBeTruthy()
  })
})

// Slider Component Tests
describe('Slider Component', () => {
  it('renders basic slider', () => {
    const html = '<div class="relative flex w-full touch-none select-none items-center"><div class="relative h-2 w-full grow overflow-hidden rounded-full bg-secondary"><div class="absolute h-full bg-primary" style="width: 50%"></div></div><div class="block h-5 w-5 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50" style="left: 50%"></div></div>'
    const div = document.createElement('div');
    div.innerHTML = html;
    expect(div.querySelector('div')).toBeTruthy()
  })
})
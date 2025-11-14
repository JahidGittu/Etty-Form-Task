import Button from './ui/button'

function ButtonForm() {
  return (
    <div className='w-[380px] h-[200px] border-primary p-5 rounded-xl flex flex-col gap-5'>
        <Button variant='primary'> Done</Button>
        <Button variant='primary'> Done</Button>
        <Button variant='primary'> Done</Button>
    </div>
  )
}

export default ButtonForm
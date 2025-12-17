import { yupResolver } from '@hookform/resolvers/yup'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import './App.css'

type FormValues = {
	name: string
	email: string
	password: string
}

const schema = yup.object({
	name: yup.string().required('Обязательное поле'),
	email: yup
		.string()
		.email('Введите корректный email')
		.required('Обязательное поле'),
	password: yup
		.string()
		.min(4, 'Минимум 4 символа')
		.required('Обязательное поле'),
})

type User = {
	id: number
	name: string
	email: string
}

export function App() {
	const [users, setUsers] = useState<User[]>(() => {
		try {
			const raw = localStorage.getItem('users')
			return raw ? JSON.parse(raw) : []
		} catch {
			return []
		}
	})

	useEffect(() => {
		try {
			localStorage.setItem('users', JSON.stringify(users))
		} catch {}
	}, [users])

	const form = useForm<FormValues>({
		resolver: yupResolver(schema),
		defaultValues: { name: '', email: '', password: '' },
	})

	const onSubmit = (data: FormValues) => {
		const newUser: User = {
			id: Date.now(),
			name: data.name,
			email: data.email,
		}
		setUsers(prev => [newUser, ...prev])
		form.reset()
	}

	const removeUser = (id: number) => {
		setUsers(prev => prev.filter(u => u.id !== id))
	}

	return (
		<div className='container'>
			<h1>Добавить пользователя</h1>
			<form onSubmit={form.handleSubmit(onSubmit)}>
				<label>
					Имя
					<input {...form.register('name')} />
					<p className='error'>{form.formState.errors.name?.message}</p>
				</label>

				<label>
					Email
					<input {...form.register('email')} />
					<p className='error'>{form.formState.errors.email?.message}</p>
				</label>

				<label>
					Пароль
					<input type='password' {...form.register('password')} />
					<p className='error'>{form.formState.errors.password?.message}</p>
				</label>

				<button type='submit'>Добавить</button>
			</form>

			<section>
				<h2>Пользователи ({users.length})</h2>
				{users.length === 0 ? (
					<p>Пока нет пользователей</p>
				) : (
					<ul>
						{users.map(u => (
							<li key={u.id}>
								<strong>{u.name}</strong> — {u.email}
								<button onClick={() => removeUser(u.id)}>Удалить</button>
							</li>
						))}
					</ul>
				)}
			</section>
		</div>
	)
}

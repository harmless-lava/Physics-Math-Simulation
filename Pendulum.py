import numpy as np
import matplotlib.pyplot as plt
from scipy.integrate import solve_ivp
from matplotlib.animation import FuncAnimation

# Parameter
L = 1.0            # Länge des Pendels (m)
g = 9.81           # Erdbeschleunigung (m/s²)
theta0 = np.pi / 4 # Anfangsauslenkung (rad)
omega0 = 0.0       # Anfangsgeschwindigkeit (rad/s)
t_max = 10         # Simulationsdauer (s)
dt = 0.05          # Zeitschritt (s)

# Differentialgleichung des Pendels
def pendulum_derivatives(t, y):
    theta, omega = y
    dtheta_dt = omega
    domega_dt = -(g / L) * np.sin(theta)
    return [dtheta_dt, domega_dt]

# Numerische Lösung
t_eval = np.arange(0, t_max, dt)
sol = solve_ivp(pendulum_derivatives, [0, t_max], [theta0, omega0], t_eval=t_eval)
theta = sol.y[0]

# Animation
fig, ax = plt.subplots()
ax.set_xlim(-L * 1.2, L * 1.2)
ax.set_ylim(-L * 1.2, L * 1.2)
ax.set_aspect('equal')

line, = ax.plot([], [], 'k-', lw=2)
circle = ax.add_patch(plt.Circle((0, 0), 0.1, fc='r'))

def animate(i):
    x = L * np.sin(theta[i])
    y = -L * np.cos(theta[i])
    line.set_data([0, x], [0, y])
    circle.set_center((x, y))
    return line, circle

ani = FuncAnimation(fig, animate, frames=len(t_eval), interval=dt*1000, blit=True)
plt.show()
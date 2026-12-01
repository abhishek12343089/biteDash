const getUser = localStorage.getItem('userAuth')
if(getUser)
{
    const nav = document.getElementById('auth_nav').innerHTML = `
        <div class="profile">
            <div class="icon" onclick="logout()">
                <i class="fa-solid fa-arrow-right-from-bracket"></i> <span>Logout</span>
            </div>
        </div>
    `
}
function logout()
{
    localStorage.removeItem('userAuth')
    window.location.href= 'login.html'
}
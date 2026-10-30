
const $ = selector => document.querySelector(selector);

const notesContainer = $("#notesContainer");
const modal = $("#noteModal");
const noteForm = $("#noteForm");

let notes = JSON.parse(localStorage.getItem("myNotes")) || [];

let currentView = "all";
let selectedTag = "";
let editingId = null;
let toastTimer;

if (!localStorage.getItem("myNotes")) {

    notes = [
        {
            id: 1,
            title: "Class Notes",
            content: "Important points from today's lecture...\n\nRevise the main concepts before the next class.",
            tag: "Study",
            favorite: false,
            archived: false,
            trashed: false,
            date: new Date().toISOString()
        },
        {
            id: 2,
            title: "Travel Ideas",
            content: "Places to visit in India:\n\n• Himachal Pradesh\n• Rajasthan\n• Kerala\n• Meghalaya",
            tag: "Travel",
            favorite: true,
            archived: false,
            trashed: false,
            date: new Date(Date.now() - 86400000).toISOString()
        },
        {
            id: 3,
            title: "Project Plan",
            content: "1. Research\n2. Design\n3. Development\n4. Testing\n5. Deployment",
            tag: "Work",
            favorite: false,
            archived: false,
            trashed: false,
            date: new Date(Date.now() - 172800000).toISOString()
        },
        {
            id: 4,
            title: "Random Ideas",
            content: "App ideas:\n\n• Study planner\n• Habit tracker\n• Recipe finder\n• Expense tracker",
            tag: "Ideas",
            favorite: false,
            archived: false,
            trashed: false,
            date: new Date(Date.now() - 259200000).toISOString()
        },
        {
            id: 5,
            title: "Things to Remember",
            content: "Small changes every day can make a big difference.\n\nStay consistent.",
            tag: "Personal",
            favorite: false,
            archived: false,
            trashed: false,
            date: new Date(Date.now() - 345600000).toISOString()
        },
        {
            id: 6,
            title: "Important Tasks",
            content: "• Complete assignments\n• Prepare for interviews\n• Practise JavaScript\n• Update portfolio",
            tag: "Important",
            favorite: false,
            archived: false,
            trashed: false,
            date: new Date(Date.now() - 432000000).toISOString()
        }
    ];

    saveNotes();
}


// SAVE NOTES

function saveNotes() {
    localStorage.setItem("myNotes", JSON.stringify(notes));
}


function formatDate(date) {
    return new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}

function showToast(message) {

    const toast = $("#toast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);

}

function escapeHTML(value = "") {

    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);

}

function updatePageTitle() {

    const titles = {
        all: "My Notes",
        favorites: "Your Favorites",
        archive: "Archived Notes",
        trash: "Recently Deleted"
    };

    $("#sectionTitle").textContent =
        selectedTag ? selectedTag + " Notes" : titles[currentView];

    $("#pageHeading").textContent =
        currentView === "all" ? "Good Morning." : titles[currentView];

}


// GET VISIBLE NOTES

function getVisibleNotes() {

    let filtered = [...notes];

    if (currentView === "all") {
        filtered = filtered.filter(note =>
            !note.archived && !note.trashed
        );
    }

    else if (currentView === "favorites") {
        filtered = filtered.filter(note =>
            note.favorite && !note.archived && !note.trashed
        );
    }

    else if (currentView === "archive") {
        filtered = filtered.filter(note =>
            note.archived && !note.trashed
        );
    }

    else if (currentView === "trash") {
        filtered = filtered.filter(note => note.trashed);
    }

    // TAG FILTER
    if (selectedTag) {
        filtered = filtered.filter(note => note.tag === selectedTag);
    }

    // SEARCH
    const search = $("#searchInput").value.toLowerCase().trim();

    if (search) {
        filtered = filtered.filter(note =>
            note.title.toLowerCase().includes(search) ||
            note.content.toLowerCase().includes(search)
        );
    }
    const sort = $("#sortSelect").value;

    if (sort === "newest") {
        filtered.sort((a, b) =>
            new Date(b.date) - new Date(a.date)
        );
    }

    else if (sort === "oldest") {
        filtered.sort((a, b) =>
            new Date(a.date) - new Date(b.date)
        );
    }

    else if (sort === "az") {
        filtered.sort((a, b) =>
            a.title.localeCompare(b.title)
        );
    }

    return filtered;

}

function renderNotes() {

    const visibleNotes = getVisibleNotes();

    updatePageTitle();

    $("#noteCount").textContent =
        `${visibleNotes.length} note${visibleNotes.length === 1 ? "" : "s"}`;

    if (!visibleNotes.length) {

        notesContainer.innerHTML = `
            <div class="empty-state">
                <h3>Nothing here yet.</h3>
                <p>Create a note or try another search.</p>
            </div>
        `;

        return;
    }

    notesContainer.innerHTML = visibleNotes.map(note => {

        return `
            <article class="note-card" data-id="${note.id}">

                <div class="note-card-top">

                    <span class="note-tag">
                        ${escapeHTML(note.tag)}
                    </span>

                    <div class="note-actions">

                        ${!note.trashed ? `
                            <button data-action="favorite" title="Favorite">
                                ${note.favorite ? "♥" : "♡"}
                            </button>
                        ` : ""}

                        ${!note.trashed && !note.archived ? `
                            <button data-action="archive" title="Archive">
                                ▱
                            </button>
                        ` : ""}

                        ${note.archived || note.trashed ? `
                            <button data-action="restore" title="Restore">
                                ↶
                            </button>
                        ` : ""}

                        ${note.trashed ? `
                            <button data-action="permanent" title="Delete permanently">
                                ×
                            </button>
                        ` : `
                            <button data-action="delete" title="Move to trash">
                                ⋯
                            </button>
                        `}

                    </div>

                </div>

                <h3 class="note-title">
                    ${escapeHTML(note.title)}
                </h3>

                <p class="note-content">
                    ${escapeHTML(note.content)}
                </p>

                <span class="note-date">
                    ${formatDate(note.date)}
                </span>

            </article>
        `;

    }).join("");

    notesContainer.querySelectorAll(".note-card").forEach(card => {

        const id = Number(card.dataset.id);

        card.addEventListener("click", event => {

            const actionButton = event.target.closest("[data-action]");

            if (actionButton) {
                handleAction(id, actionButton.dataset.action);
                return;
            }

            if (currentView !== "trash") {
                openEditor(id);
            }

        });

    });

}
function handleAction(id, action) {

    const note = notes.find(item => item.id === id);

    if (!note) return;

    if (action === "favorite") {

        note.favorite = !note.favorite;

        showToast(
            note.favorite
                ? "Added to favorites"
                : "Removed from favorites"
        );

    }

    else if (action === "archive") {

        note.archived = true;
        note.favorite = false;

        showToast("Note archived");

    }

    else if (action === "delete") {

        note.trashed = true;

        showToast("Moved to trash");

    }

    else if (action === "restore") {

        note.trashed = false;
        note.archived = false;

        showToast("Note restored");

    }

    else if (action === "permanent") {

        const confirmDelete = confirm(
            "Delete this note permanently?"
        );

        if (!confirmDelete) return;

        notes = notes.filter(item => item.id !== id);

        showToast("Note permanently deleted");

    }

    saveNotes();
    renderNotes();

}

function openEditor(id = null) {

    editingId = id;

    noteForm.reset();

    if (id !== null) {

        const note = notes.find(item => item.id === id);

        if (!note) return;

        $("#modalHeading").textContent = "Edit Note";
        $("#noteTitle").value = note.title;
        $("#noteContent").value = note.content;
        $("#noteTag").value = note.tag;

    } else {

        $("#modalHeading").textContent = "Create a Note";

    }

    modal.classList.remove("hidden");
    $("#noteTitle").focus();

}

function closeEditor() {

    modal.classList.add("hidden");
    noteForm.reset();

    editingId = null;

}

noteForm.addEventListener("submit", event => {

    event.preventDefault();

    const title = $("#noteTitle").value.trim();
    const content = $("#noteContent").value.trim();
    const tag = $("#noteTag").value;

    if (!title || !content) return;

    if (editingId !== null) {

        const note = notes.find(item => item.id === editingId);

        if (!note) return;

        note.title = title;
        note.content = content;
        note.tag = tag;
        note.date = new Date().toISOString();

        showToast("Note updated");

    } else {

        const newNote = {
            id: Date.now(),
            title,
            content,
            tag,
            favorite: false,
            archived: false,
            trashed: false,
            date: new Date().toISOString()
        };

        notes.unshift(newNote);

        showToast("Note created");

    }

    saveNotes();
    closeEditor();

    currentView = "all";
    selectedTag = "";

    document.querySelectorAll(".nav").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.view === "all"
        );
    });

    document.querySelectorAll(".tag-filter").forEach(button => {
        button.classList.remove("active");
    });

    renderNotes();

});

$("#newNoteButton").addEventListener("click", () => {
    openEditor();
});

$("#closeModal").addEventListener("click", closeEditor);

$("#modalBackdrop").addEventListener("click", closeEditor);

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeEditor();
    }

});
document.querySelectorAll(".nav").forEach(button => {

    button.addEventListener("click", () => {

        currentView = button.dataset.view;
        selectedTag = "";

        document.querySelectorAll(".nav").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        document.querySelectorAll(".tag-filter").forEach(item => {
            item.classList.remove("active");
        });

        renderNotes();

    });

});

document.querySelectorAll(".tag-filter").forEach(button => {

    button.addEventListener("click", () => {

        selectedTag =
            selectedTag === button.dataset.tag
                ? ""
                : button.dataset.tag;

        currentView = "all";

        document.querySelectorAll(".nav").forEach(item => {
            item.classList.toggle(
                "active",
                item.dataset.view === "all"
            );
        });

        document.querySelectorAll(".tag-filter").forEach(item => {
            item.classList.remove("active");
        });

        if (selectedTag) {
            button.classList.add("active");
        }

        renderNotes();

    });

});

$("#searchInput").addEventListener("input", renderNotes);

$("#sortSelect").addEventListener("change", renderNotes);


// GRID VIEW

$("#gridView").addEventListener("click", () => {

    notesContainer.classList.remove("list-view");

    $("#gridView").classList.add("active");
    $("#listView").classList.remove("active");

});


// LIST VIEW

$("#listView").addEventListener("click", () => {

    notesContainer.classList.add("list-view");

    $("#listView").classList.add("active");
    $("#gridView").classList.remove("active");

});

renderNotes();

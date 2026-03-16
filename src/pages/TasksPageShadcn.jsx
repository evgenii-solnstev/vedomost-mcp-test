import React, { useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { NotificationBanner } from '@/components/ui/notification-banner'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import {
  Search,
  Filter,
  FileText,
  CreditCard,
  Bell,
  Plus,
  MoreHorizontal,
  ClipboardList,
} from 'lucide-react'
import {
  TASKS_DATA,
  STATUS_LABELS,
  TAB_OPTIONS,
  PAGE_SIZE,
  getUniqueExecutors,
  getCountByStatus,
} from '@/data/tasksData'
import './TasksPageShadcn.css'

const STATUS_BADGE_VARIANT = {
  draft: 'secondary',
  in_progress: 'processing',
  done: 'success',
  problems: 'warning',
  archive: 'archive',
}

const MENU_ITEMS = [
  { key: 'general', label: 'Общее' },
  { key: 'invitations', label: 'Приглашения' },
  { key: 'executors', label: 'Исполнители' },
  { key: 'tasks', label: 'Задания' },
  { key: 'contracts', label: 'Договоры' },
  { key: 'handbooks', label: 'Справочники' },
  { key: 'help', label: 'Помощь' },
]

export default function TasksPageShadcn() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusSelect, setStatusSelect] = useState('')
  const [executorSelect, setExecutorSelect] = useState('')
  const [tabFilter, setTabFilter] = useState('all')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const executors = useMemo(() => getUniqueExecutors(TASKS_DATA), [])
  const counts = useMemo(() => getCountByStatus(TASKS_DATA), [])

  const filteredData = useMemo(() => {
    return TASKS_DATA.filter((t) => {
      const matchSearch =
        !searchQuery ||
        [t.title, t.meta, t.executor].some(
          (v) => v && String(v).toLowerCase().includes(searchQuery.toLowerCase())
        )
      const matchStatus = !statusSelect || t.status === statusSelect
      const matchExecutor = !executorSelect || t.executor === executorSelect
      const matchTab = tabFilter === 'all' || t.status === tabFilter
      return matchSearch && matchStatus && matchExecutor && matchTab
    })
  }, [searchQuery, statusSelect, executorSelect, tabFilter])

  const visibleData = useMemo(
    () => filteredData.slice(0, visibleCount),
    [filteredData, visibleCount]
  )
  const hasMore = visibleCount < filteredData.length

  const resetFilters = () => {
    setSearchQuery('')
    setStatusSelect('')
    setExecutorSelect('')
    setTabFilter('all')
    setVisibleCount(PAGE_SIZE)
  }

  const totalCount = useMemo(
    () => Object.values(counts).reduce((a, b) => a + b, 0),
    [counts]
  )
  const tabSegments = useMemo(
    () =>
      TAB_OPTIONS.map((opt) => ({
        label:
          opt.value === 'all'
            ? `Все (${totalCount})`
            : `${STATUS_LABELS[opt.value]} (${counts[opt.value] ?? 0})`,
        value: opt.value,
      })),
    [counts, totalCount]
  )

  return (
    <div className="flex min-h-screen">
      <Sidebar>
        <SidebarHeader>
          <div className="px-2 py-2 font-semibold text-[hsl(var(--sidebar-foreground))]">
            Лого
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Навигация</SidebarGroupLabel>
            <SidebarMenu>
              {MENU_ITEMS.map((item) => (
                <SidebarMenuItem key={item.key}>
                  <SidebarMenuButton
                    href="#"
                    isActive={item.key === 'tasks'}
                  >
                    {item.label}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <div className="flex w-full items-center gap-2 rounded-md px-2 py-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[hsl(var(--sidebar-primary))] text-xs font-medium text-[hsl(var(--sidebar-primary-foreground))]">
                  ЛК
                </div>
                <span className="text-sm font-medium">
                  Личный кабинет
                </span>
              </div>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <a href="#" className="gap-2">
                  <Bell className="h-4 w-4" />
                  Уведомления
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>

      {/* Main: 12 cols, content in 10 cols centered */}
      <main className="flex-1 bg-muted/30 p-6">
        <div className="grid grid-cols-12 gap-0">
          <div className="col-start-2 col-end-12 min-w-0">
            <div className="mb-6 flex items-center justify-between">
              <h1 className="text-xl font-semibold">Задания</h1>
              <Button size="lg" asChild>
                <a href="create.html">
                  <Plus className="h-4 w-4" />
                  Создать
                </a>
              </Button>
            </div>

            <NotificationBanner
              className="mb-6"
              icon={<ClipboardList className="h-8 w-8" />}
              title="Необходимы действия с заданиями (8)"
              description="— Создать акты 2\n— Подписать акты 2\n— Оплатить 2"
              action={
                <Button variant="outline" size="sm">
                  К действиям
                </Button>
              }
            />

            <div className="space-y-4">
              <div className="tasks-filters-row">
                <div className="tasks-search-wrap">
                  <Search className="tasks-search-icon h-4 w-4" />
                  <Input
                    placeholder="Поиск по услугам, исполнителям и др"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value)
                      setVisibleCount(PAGE_SIZE)
                    }}
                  />
                </div>
                <Select
                  value={statusSelect || ''}
                  onChange={(e) => {
                    setStatusSelect(e.target.value)
                    setVisibleCount(PAGE_SIZE)
                  }}
                  className="tasks-select"
                >
                  <option value="">Статусы заданий</option>
                  {Object.entries(STATUS_LABELS).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </Select>
                <Select
                  value={executorSelect || ''}
                  onChange={(e) => {
                    setExecutorSelect(e.target.value)
                    setVisibleCount(PAGE_SIZE)
                  }}
                  className="tasks-select"
                >
                  <option value="">Исполнитель</option>
                  {executors.map((e) => (
                    <option key={e} value={e}>
                      {e}
                    </option>
                  ))}
                </Select>
                <Button variant="outline" size="icon" className="tasks-filter-btn">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>

              <div className="tasks-segmented">
                <div className="tasks-segmented__tabs">
                  {tabSegments.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      className={`tasks-segmented__tab ${
                        tabFilter === opt.value ? 'tasks-segmented__tab--active' : ''
                      }`}
                      onClick={() => {
                        setTabFilter(opt.value)
                        setVisibleCount(PAGE_SIZE)
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <div className="tasks-segmented__meta">
                  <span>Всего {filteredData.length}</span>
                  <button
                    type="button"
                    className="tasks-segmented__reset"
                    onClick={resetFilters}
                  >
                    Сбросить
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-lg border border-border bg-background">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[120px]">Статус</TableHead>
                    <TableHead className="min-w-[280px]">Задание</TableHead>
                    <TableHead className="w-[200px]">
                      Сумма / Исполнитель / Срок
                    </TableHead>
                    <TableHead className="w-[72px] text-center">
                      Действия
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {visibleData.map((row) => (
                    <TableRow key={row.id}>
                      <TableCell>
                        <Badge variant={STATUS_BADGE_VARIANT[row.status] ?? 'secondary'}>
                          {STATUS_LABELS[row.status] ?? row.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-1">
                          <span className="text-xs text-muted-foreground">
                            {row.meta}
                          </span>
                          <span className="text-sm">{row.title}</span>
                          {row.actions?.length > 0 && (
                            <div className="mt-2 flex flex-wrap gap-1">
                              {row.actions.map((a, i) => (
                                <Button
                                  key={i}
                                  variant="link"
                                  size="sm"
                                  className="h-auto p-0 text-sm"
                                  onClick={() =>
                                    console.log('Action', row.id, a.label)
                                  }
                                >
                                  {a.icon === 'file' ? (
                                    <FileText className="mr-1 h-3.5 w-3.5" />
                                  ) : (
                                    <CreditCard className="mr-1 h-3.5 w-3.5" />
                                  )}
                                  {a.label}
                                </Button>
                              ))}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-0.5">
                          <span className="text-sm font-semibold">
                            {row.price}
                          </span>
                          {row.executor && (
                            <span className="text-sm text-muted-foreground">
                              {row.executor}
                            </span>
                          )}
                          <span className="text-sm text-muted-foreground">
                            {row.dateRange}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-center align-middle">
                        <Button variant="ghost" size="icon-sm">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Действия</span>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {hasMore && (
              <div className="mt-4 text-center">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                >
                  Загрузить ещё
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

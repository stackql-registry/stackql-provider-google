--- 
title: sessions
hide_title: false
hide_table_of_contents: false
keywords:
  - sessions
  - discoveryengine
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the sessions resource in the google discoveryengine service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>sessions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="sessions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.discoveryengine.sessions" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_collections_data_stores_sessions_get"
    values={[
        { label: 'projects_locations_collections_data_stores_sessions_get', value: 'projects_locations_collections_data_stores_sessions_get' },
        { label: 'projects_locations_collections_engines_sessions_get', value: 'projects_locations_collections_engines_sessions_get' },
        { label: 'projects_locations_collections_data_stores_sessions_list', value: 'projects_locations_collections_data_stores_sessions_list' },
        { label: 'projects_locations_collections_engines_sessions_list', value: 'projects_locations_collections_engines_sessions_list' },
        { label: 'projects_locations_data_stores_sessions_get', value: 'projects_locations_data_stores_sessions_get' },
        { label: 'projects_locations_data_stores_sessions_list', value: 'projects_locations_data_stores_sessions_list' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_sessions_get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Immutable. Fully qualified name `projects/&#123;project&#125;/locations/global/collections/&#123;collection&#125;/engines/&#123;engine&#125;/sessions/*`</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. The display name of the session. This field is used to identify the session in the UI. By default, the display name is the first turn query text in the session.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the session finished.</td>
</tr>
<tr>
    <td><CopyableCode code="isPinned" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether the session is pinned, pinned session will be displayed on the top of the session list.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>array</code></td>
    <td>Optional. The labels for the session. Can be set as filter in ListSessionsRequest.</td>
</tr>
<tr>
    <td><CopyableCode code="pendingAsyncAssistOperationId" /></td>
    <td><code>string</code></td>
    <td>Output only. Full resource name of an in-progress AsyncAssist operation for this session, e.g. `projects/*/locations/*/collections/*/engines/*/sessions/*/operations/*`. Set when the operation starts and cleared when it finishes.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the session started.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>The state of the session. (STATE_UNSPECIFIED, IN_PROGRESS)</td>
</tr>
<tr>
    <td><CopyableCode code="turns" /></td>
    <td><code>array</code></td>
    <td>Turns.</td>
</tr>
<tr>
    <td><CopyableCode code="userPseudoId" /></td>
    <td><code>string</code></td>
    <td>A unique identifier for tracking users.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_collections_engines_sessions_get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Immutable. Fully qualified name `projects/&#123;project&#125;/locations/global/collections/&#123;collection&#125;/engines/&#123;engine&#125;/sessions/*`</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. The display name of the session. This field is used to identify the session in the UI. By default, the display name is the first turn query text in the session.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the session finished.</td>
</tr>
<tr>
    <td><CopyableCode code="isPinned" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether the session is pinned, pinned session will be displayed on the top of the session list.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>array</code></td>
    <td>Optional. The labels for the session. Can be set as filter in ListSessionsRequest.</td>
</tr>
<tr>
    <td><CopyableCode code="pendingAsyncAssistOperationId" /></td>
    <td><code>string</code></td>
    <td>Output only. Full resource name of an in-progress AsyncAssist operation for this session, e.g. `projects/*/locations/*/collections/*/engines/*/sessions/*/operations/*`. Set when the operation starts and cleared when it finishes.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the session started.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>The state of the session. (STATE_UNSPECIFIED, IN_PROGRESS)</td>
</tr>
<tr>
    <td><CopyableCode code="turns" /></td>
    <td><code>array</code></td>
    <td>Turns.</td>
</tr>
<tr>
    <td><CopyableCode code="userPseudoId" /></td>
    <td><code>string</code></td>
    <td>A unique identifier for tracking users.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_collections_data_stores_sessions_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Immutable. Fully qualified name `projects/&#123;project&#125;/locations/global/collections/&#123;collection&#125;/engines/&#123;engine&#125;/sessions/*`</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. The display name of the session. This field is used to identify the session in the UI. By default, the display name is the first turn query text in the session.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the session finished.</td>
</tr>
<tr>
    <td><CopyableCode code="isPinned" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether the session is pinned, pinned session will be displayed on the top of the session list.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>array</code></td>
    <td>Optional. The labels for the session. Can be set as filter in ListSessionsRequest.</td>
</tr>
<tr>
    <td><CopyableCode code="pendingAsyncAssistOperationId" /></td>
    <td><code>string</code></td>
    <td>Output only. Full resource name of an in-progress AsyncAssist operation for this session, e.g. `projects/*/locations/*/collections/*/engines/*/sessions/*/operations/*`. Set when the operation starts and cleared when it finishes.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the session started.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>The state of the session. (STATE_UNSPECIFIED, IN_PROGRESS)</td>
</tr>
<tr>
    <td><CopyableCode code="turns" /></td>
    <td><code>array</code></td>
    <td>Turns.</td>
</tr>
<tr>
    <td><CopyableCode code="userPseudoId" /></td>
    <td><code>string</code></td>
    <td>A unique identifier for tracking users.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_collections_engines_sessions_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Immutable. Fully qualified name `projects/&#123;project&#125;/locations/global/collections/&#123;collection&#125;/engines/&#123;engine&#125;/sessions/*`</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. The display name of the session. This field is used to identify the session in the UI. By default, the display name is the first turn query text in the session.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the session finished.</td>
</tr>
<tr>
    <td><CopyableCode code="isPinned" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether the session is pinned, pinned session will be displayed on the top of the session list.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>array</code></td>
    <td>Optional. The labels for the session. Can be set as filter in ListSessionsRequest.</td>
</tr>
<tr>
    <td><CopyableCode code="pendingAsyncAssistOperationId" /></td>
    <td><code>string</code></td>
    <td>Output only. Full resource name of an in-progress AsyncAssist operation for this session, e.g. `projects/*/locations/*/collections/*/engines/*/sessions/*/operations/*`. Set when the operation starts and cleared when it finishes.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the session started.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>The state of the session. (STATE_UNSPECIFIED, IN_PROGRESS)</td>
</tr>
<tr>
    <td><CopyableCode code="turns" /></td>
    <td><code>array</code></td>
    <td>Turns.</td>
</tr>
<tr>
    <td><CopyableCode code="userPseudoId" /></td>
    <td><code>string</code></td>
    <td>A unique identifier for tracking users.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_data_stores_sessions_get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Immutable. Fully qualified name `projects/&#123;project&#125;/locations/global/collections/&#123;collection&#125;/engines/&#123;engine&#125;/sessions/*`</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. The display name of the session. This field is used to identify the session in the UI. By default, the display name is the first turn query text in the session.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the session finished.</td>
</tr>
<tr>
    <td><CopyableCode code="isPinned" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether the session is pinned, pinned session will be displayed on the top of the session list.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>array</code></td>
    <td>Optional. The labels for the session. Can be set as filter in ListSessionsRequest.</td>
</tr>
<tr>
    <td><CopyableCode code="pendingAsyncAssistOperationId" /></td>
    <td><code>string</code></td>
    <td>Output only. Full resource name of an in-progress AsyncAssist operation for this session, e.g. `projects/*/locations/*/collections/*/engines/*/sessions/*/operations/*`. Set when the operation starts and cleared when it finishes.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the session started.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>The state of the session. (STATE_UNSPECIFIED, IN_PROGRESS)</td>
</tr>
<tr>
    <td><CopyableCode code="turns" /></td>
    <td><code>array</code></td>
    <td>Turns.</td>
</tr>
<tr>
    <td><CopyableCode code="userPseudoId" /></td>
    <td><code>string</code></td>
    <td>A unique identifier for tracking users.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_data_stores_sessions_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Immutable. Fully qualified name `projects/&#123;project&#125;/locations/global/collections/&#123;collection&#125;/engines/&#123;engine&#125;/sessions/*`</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. The display name of the session. This field is used to identify the session in the UI. By default, the display name is the first turn query text in the session.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the session finished.</td>
</tr>
<tr>
    <td><CopyableCode code="isPinned" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether the session is pinned, pinned session will be displayed on the top of the session list.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>array</code></td>
    <td>Optional. The labels for the session. Can be set as filter in ListSessionsRequest.</td>
</tr>
<tr>
    <td><CopyableCode code="pendingAsyncAssistOperationId" /></td>
    <td><code>string</code></td>
    <td>Output only. Full resource name of an in-progress AsyncAssist operation for this session, e.g. `projects/*/locations/*/collections/*/engines/*/sessions/*/operations/*`. Set when the operation starts and cleared when it finishes.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the session started.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>The state of the session. (STATE_UNSPECIFIED, IN_PROGRESS)</td>
</tr>
<tr>
    <td><CopyableCode code="turns" /></td>
    <td><code>array</code></td>
    <td>Turns.</td>
</tr>
<tr>
    <td><CopyableCode code="userPseudoId" /></td>
    <td><code>string</code></td>
    <td>A unique identifier for tracking users.</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#projects_locations_collections_data_stores_sessions_get"><CopyableCode code="projects_locations_collections_data_stores_sessions_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-sessions_id"><code>sessions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-include_answer_details"><code>include_answer_details</code></a></td>
    <td>Gets a Session.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_engines_sessions_get"><CopyableCode code="projects_locations_collections_engines_sessions_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-engines_id"><code>engines_id</code></a>, <a href="#parameter-sessions_id"><code>sessions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-include_answer_details"><code>include_answer_details</code></a></td>
    <td>Gets a Session.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_sessions_list"><CopyableCode code="projects_locations_collections_data_stores_sessions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all Sessions by their parent DataStore.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_engines_sessions_list"><CopyableCode code="projects_locations_collections_engines_sessions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-engines_id"><code>engines_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all Sessions by their parent DataStore.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_sessions_get"><CopyableCode code="projects_locations_data_stores_sessions_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-sessions_id"><code>sessions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-include_answer_details"><code>include_answer_details</code></a></td>
    <td>Gets a Session.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_sessions_list"><CopyableCode code="projects_locations_data_stores_sessions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all Sessions by their parent DataStore.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_sessions_create"><CopyableCode code="projects_locations_collections_data_stores_sessions_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-session_id"><code>session_id</code></a></td>
    <td>Creates a Session. If the Session to create already exists, an ALREADY_EXISTS error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_engines_sessions_create"><CopyableCode code="projects_locations_collections_engines_sessions_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-engines_id"><code>engines_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-session_id"><code>session_id</code></a></td>
    <td>Creates a Session. If the Session to create already exists, an ALREADY_EXISTS error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_sessions_create"><CopyableCode code="projects_locations_data_stores_sessions_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-session_id"><code>session_id</code></a></td>
    <td>Creates a Session. If the Session to create already exists, an ALREADY_EXISTS error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_sessions_patch"><CopyableCode code="projects_locations_collections_data_stores_sessions_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-sessions_id"><code>sessions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a Session. Session action type cannot be changed. If the Session to update does not exist, a NOT_FOUND error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_engines_sessions_patch"><CopyableCode code="projects_locations_collections_engines_sessions_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-engines_id"><code>engines_id</code></a>, <a href="#parameter-sessions_id"><code>sessions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a Session. Session action type cannot be changed. If the Session to update does not exist, a NOT_FOUND error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_sessions_patch"><CopyableCode code="projects_locations_data_stores_sessions_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-sessions_id"><code>sessions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a Session. Session action type cannot be changed. If the Session to update does not exist, a NOT_FOUND error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_sessions_delete"><CopyableCode code="projects_locations_collections_data_stores_sessions_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-sessions_id"><code>sessions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a Session. If the Session to delete does not exist, a NOT_FOUND error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_engines_sessions_delete"><CopyableCode code="projects_locations_collections_engines_sessions_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-engines_id"><code>engines_id</code></a>, <a href="#parameter-sessions_id"><code>sessions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a Session. If the Session to delete does not exist, a NOT_FOUND error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_sessions_delete"><CopyableCode code="projects_locations_data_stores_sessions_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-sessions_id"><code>sessions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a Session. If the Session to delete does not exist, a NOT_FOUND error is returned.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-collections_id">
    <td><CopyableCode code="collections_id" /></td>
    <td><code>string</code></td>
    <td> (wire: collectionsId)</td>
</tr>
<tr id="parameter-data_stores_id">
    <td><CopyableCode code="data_stores_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dataStoresId)</td>
</tr>
<tr id="parameter-engines_id">
    <td><CopyableCode code="engines_id" /></td>
    <td><code>string</code></td>
    <td> (wire: enginesId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-sessions_id">
    <td><CopyableCode code="sessions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: sessionsId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-include_answer_details">
    <td><CopyableCode code="include_answer_details" /></td>
    <td><code>boolean</code></td>
    <td> (wire: includeAnswerDetails)</td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-session_id">
    <td><CopyableCode code="session_id" /></td>
    <td><code>string</code></td>
    <td> (wire: sessionId)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_collections_data_stores_sessions_get"
    values={[
        { label: 'projects_locations_collections_data_stores_sessions_get', value: 'projects_locations_collections_data_stores_sessions_get' },
        { label: 'projects_locations_collections_engines_sessions_get', value: 'projects_locations_collections_engines_sessions_get' },
        { label: 'projects_locations_collections_data_stores_sessions_list', value: 'projects_locations_collections_data_stores_sessions_list' },
        { label: 'projects_locations_collections_engines_sessions_list', value: 'projects_locations_collections_engines_sessions_list' },
        { label: 'projects_locations_data_stores_sessions_get', value: 'projects_locations_data_stores_sessions_get' },
        { label: 'projects_locations_data_stores_sessions_list', value: 'projects_locations_data_stores_sessions_list' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_sessions_get">

Gets a Session.

```sql
SELECT
name,
displayName,
endTime,
isPinned,
labels,
pendingAsyncAssistOperationId,
startTime,
state,
turns,
userPseudoId
FROM google.discoveryengine.sessions
WHERE locations_id = '{{ locations_id }}' -- required
AND collections_id = '{{ collections_id }}' -- required
AND data_stores_id = '{{ data_stores_id }}' -- required
AND sessions_id = '{{ sessions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND include_answer_details = '{{ include_answer_details }}'
;
```
</TabItem>
<TabItem value="projects_locations_collections_engines_sessions_get">

Gets a Session.

```sql
SELECT
name,
displayName,
endTime,
isPinned,
labels,
pendingAsyncAssistOperationId,
startTime,
state,
turns,
userPseudoId
FROM google.discoveryengine.sessions
WHERE locations_id = '{{ locations_id }}' -- required
AND collections_id = '{{ collections_id }}' -- required
AND engines_id = '{{ engines_id }}' -- required
AND sessions_id = '{{ sessions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND include_answer_details = '{{ include_answer_details }}'
;
```
</TabItem>
<TabItem value="projects_locations_collections_data_stores_sessions_list">

Lists all Sessions by their parent DataStore.

```sql
SELECT
name,
displayName,
endTime,
isPinned,
labels,
pendingAsyncAssistOperationId,
startTime,
state,
turns,
userPseudoId
FROM google.discoveryengine.sessions
WHERE locations_id = '{{ locations_id }}' -- required
AND collections_id = '{{ collections_id }}' -- required
AND data_stores_id = '{{ data_stores_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_collections_engines_sessions_list">

Lists all Sessions by their parent DataStore.

```sql
SELECT
name,
displayName,
endTime,
isPinned,
labels,
pendingAsyncAssistOperationId,
startTime,
state,
turns,
userPseudoId
FROM google.discoveryengine.sessions
WHERE locations_id = '{{ locations_id }}' -- required
AND collections_id = '{{ collections_id }}' -- required
AND engines_id = '{{ engines_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_sessions_get">

Gets a Session.

```sql
SELECT
name,
displayName,
endTime,
isPinned,
labels,
pendingAsyncAssistOperationId,
startTime,
state,
turns,
userPseudoId
FROM google.discoveryengine.sessions
WHERE locations_id = '{{ locations_id }}' -- required
AND data_stores_id = '{{ data_stores_id }}' -- required
AND sessions_id = '{{ sessions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND include_answer_details = '{{ include_answer_details }}'
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_sessions_list">

Lists all Sessions by their parent DataStore.

```sql
SELECT
name,
displayName,
endTime,
isPinned,
labels,
pendingAsyncAssistOperationId,
startTime,
state,
turns,
userPseudoId
FROM google.discoveryengine.sessions
WHERE locations_id = '{{ locations_id }}' -- required
AND data_stores_id = '{{ data_stores_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_collections_data_stores_sessions_create"
    values={[
        { label: 'projects_locations_collections_data_stores_sessions_create', value: 'projects_locations_collections_data_stores_sessions_create' },
        { label: 'projects_locations_collections_engines_sessions_create', value: 'projects_locations_collections_engines_sessions_create' },
        { label: 'projects_locations_data_stores_sessions_create', value: 'projects_locations_data_stores_sessions_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_sessions_create">

Creates a Session. If the Session to create already exists, an ALREADY_EXISTS error is returned.

```sql
INSERT INTO google.discoveryengine.sessions (
data__displayName,
data__isPinned,
data__labels,
data__name,
data__state,
data__turns,
data__userPseudoId,
locations_id,
collections_id,
data_stores_id,
projectsId,
session_id
)
SELECT 
'{{ displayName }}',
{{ isPinned }},
'{{ labels }}',
'{{ name }}',
'{{ state }}',
'{{ turns }}',
'{{ userPseudoId }}',
'{{ locations_id }}',
'{{ collections_id }}',
'{{ data_stores_id }}',
'{{ projectsId }}',
'{{ session_id }}'
RETURNING
name,
displayName,
endTime,
isPinned,
labels,
pendingAsyncAssistOperationId,
startTime,
state,
turns,
userPseudoId
;
```
</TabItem>
<TabItem value="projects_locations_collections_engines_sessions_create">

Creates a Session. If the Session to create already exists, an ALREADY_EXISTS error is returned.

```sql
INSERT INTO google.discoveryengine.sessions (
data__displayName,
data__isPinned,
data__labels,
data__name,
data__state,
data__turns,
data__userPseudoId,
locations_id,
collections_id,
engines_id,
projectsId,
session_id
)
SELECT 
'{{ displayName }}',
{{ isPinned }},
'{{ labels }}',
'{{ name }}',
'{{ state }}',
'{{ turns }}',
'{{ userPseudoId }}',
'{{ locations_id }}',
'{{ collections_id }}',
'{{ engines_id }}',
'{{ projectsId }}',
'{{ session_id }}'
RETURNING
name,
displayName,
endTime,
isPinned,
labels,
pendingAsyncAssistOperationId,
startTime,
state,
turns,
userPseudoId
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_sessions_create">

Creates a Session. If the Session to create already exists, an ALREADY_EXISTS error is returned.

```sql
INSERT INTO google.discoveryengine.sessions (
data__displayName,
data__isPinned,
data__labels,
data__name,
data__state,
data__turns,
data__userPseudoId,
locations_id,
data_stores_id,
projectsId,
session_id
)
SELECT 
'{{ displayName }}',
{{ isPinned }},
'{{ labels }}',
'{{ name }}',
'{{ state }}',
'{{ turns }}',
'{{ userPseudoId }}',
'{{ locations_id }}',
'{{ data_stores_id }}',
'{{ projectsId }}',
'{{ session_id }}'
RETURNING
name,
displayName,
endTime,
isPinned,
labels,
pendingAsyncAssistOperationId,
startTime,
state,
turns,
userPseudoId
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: sessions
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the sessions resource.
    - name: collections_id
      value: "{{ collections_id }}"
      description: Required parameter for the sessions resource.
    - name: data_stores_id
      value: "{{ data_stores_id }}"
      description: Required parameter for the sessions resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the sessions resource.
    - name: engines_id
      value: "{{ engines_id }}"
      description: Required parameter for the sessions resource.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. The display name of the session. This field is used to identify the session in the UI. By default, the display name is the first turn query text in the session.
    - name: isPinned
      value: {{ isPinned }}
      description: |
        Optional. Whether the session is pinned, pinned session will be displayed on the top of the session list.
    - name: labels
      value:
        - "{{ labels }}"
      description: |
        Optional. The labels for the session. Can be set as filter in ListSessionsRequest.
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. Fully qualified name \`projects/{project}/locations/global/collections/{collection}/engines/{engine}/sessions/*\`
    - name: state
      value: "{{ state }}"
      description: |
        The state of the session.
      valid_values: ['STATE_UNSPECIFIED', 'IN_PROGRESS']
    - name: turns
      description: |
        Turns.
      value:
        - answer: "{{ answer }}"
          detailedAnswer:
            answerSkippedReasons:
              - "{{ answerSkippedReasons }}"
            answerText: "{{ answerText }}"
            citations:
              - endIndex: "{{ endIndex }}"
                sources: "{{ sources }}"
                startIndex: "{{ startIndex }}"
            completeTime: "{{ completeTime }}"
            createTime: "{{ createTime }}"
            groundingScore: {{ groundingScore }}
            groundingSupports:
              - endIndex: "{{ endIndex }}"
                groundingCheckRequired: {{ groundingCheckRequired }}
                groundingScore: {{ groundingScore }}
                sources: "{{ sources }}"
                startIndex: "{{ startIndex }}"
            name: "{{ name }}"
            queryUnderstandingInfo:
              queryClassificationInfo:
                - positive: {{ positive }}
                  type: "{{ type }}"
            references:
              - chunkInfo:
                  chunk: "{{ chunk }}"
                  content: "{{ content }}"
                  documentMetadata:
                    document: "{{ document }}"
                    pageIdentifier: "{{ pageIdentifier }}"
                    structData: "{{ structData }}"
                    title: "{{ title }}"
                    uri: "{{ uri }}"
                  relevanceScore: {{ relevanceScore }}
                structuredDocumentInfo:
                  document: "{{ document }}"
                  structData: "{{ structData }}"
                  title: "{{ title }}"
                  uri: "{{ uri }}"
                unstructuredDocumentInfo:
                  chunkContents:
                    - content: "{{ content }}"
                      pageIdentifier: "{{ pageIdentifier }}"
                      relevanceScore: {{ relevanceScore }}
                  document: "{{ document }}"
                  structData: "{{ structData }}"
                  title: "{{ title }}"
                  uri: "{{ uri }}"
            relatedQuestions:
              - "{{ relatedQuestions }}"
            safetyRatings:
              - blocked: {{ blocked }}
                category: "{{ category }}"
                probability: "{{ probability }}"
                probabilityScore: {{ probabilityScore }}
                severity: "{{ severity }}"
                severityScore: {{ severityScore }}
            state: "{{ state }}"
            steps:
              - actions: "{{ actions }}"
                description: "{{ description }}"
                state: "{{ state }}"
                thought: "{{ thought }}"
          detailedAssistAnswer:
            assistSkippedReasons:
              - "{{ assistSkippedReasons }}"
            connectorDisplayNames: "{{ connectorDisplayNames }}"
            customerPolicyEnforcementResult:
              policyResults:
                - bannedPhraseEnforcementResult:
                    bannedPhrases: "{{ bannedPhrases }}"
                  modelArmorEnforcementResult:
                    error: "{{ error }}"
                    modelArmorViolation: "{{ modelArmorViolation }}"
              verdict: "{{ verdict }}"
              violationSource: "{{ violationSource }}"
            name: "{{ name }}"
            replies:
              - createTime: "{{ createTime }}"
                groundedContent:
                  citationMetadata:
                    citations: "{{ citations }}"
                  content:
                    codeExecutionResult: "{{ codeExecutionResult }}"
                    executableCode: "{{ executableCode }}"
                    file: "{{ file }}"
                    inlineData: "{{ inlineData }}"
                    role: "{{ role }}"
                    text: "{{ text }}"
                    thought: {{ thought }}
                  textGroundingMetadata:
                    references: "{{ references }}"
                    segments: "{{ segments }}"
                    visualSegments: "{{ visualSegments }}"
            state: "{{ state }}"
            toolDisplayNames: "{{ toolDisplayNames }}"
          live: {{ live }}
          query:
            queryId: "{{ queryId }}"
            text: "{{ text }}"
          queryConfig: "{{ queryConfig }}"
    - name: userPseudoId
      value: "{{ userPseudoId }}"
      description: |
        A unique identifier for tracking users.
    - name: session_id
      value: "{{ session_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_collections_data_stores_sessions_patch"
    values={[
        { label: 'projects_locations_collections_data_stores_sessions_patch', value: 'projects_locations_collections_data_stores_sessions_patch' },
        { label: 'projects_locations_collections_engines_sessions_patch', value: 'projects_locations_collections_engines_sessions_patch' },
        { label: 'projects_locations_data_stores_sessions_patch', value: 'projects_locations_data_stores_sessions_patch' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_sessions_patch">

Updates a Session. Session action type cannot be changed. If the Session to update does not exist, a NOT_FOUND error is returned.

```sql
UPDATE google.discoveryengine.sessions
SET 
data__displayName = '{{ displayName }}',
data__isPinned = {{ isPinned }},
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__state = '{{ state }}',
data__turns = '{{ turns }}',
data__userPseudoId = '{{ userPseudoId }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND collections_id = '{{ collections_id }}' --required
AND data_stores_id = '{{ data_stores_id }}' --required
AND sessions_id = '{{ sessions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
displayName,
endTime,
isPinned,
labels,
pendingAsyncAssistOperationId,
startTime,
state,
turns,
userPseudoId;
```
</TabItem>
<TabItem value="projects_locations_collections_engines_sessions_patch">

Updates a Session. Session action type cannot be changed. If the Session to update does not exist, a NOT_FOUND error is returned.

```sql
UPDATE google.discoveryengine.sessions
SET 
data__displayName = '{{ displayName }}',
data__isPinned = {{ isPinned }},
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__state = '{{ state }}',
data__turns = '{{ turns }}',
data__userPseudoId = '{{ userPseudoId }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND collections_id = '{{ collections_id }}' --required
AND engines_id = '{{ engines_id }}' --required
AND sessions_id = '{{ sessions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
displayName,
endTime,
isPinned,
labels,
pendingAsyncAssistOperationId,
startTime,
state,
turns,
userPseudoId;
```
</TabItem>
<TabItem value="projects_locations_data_stores_sessions_patch">

Updates a Session. Session action type cannot be changed. If the Session to update does not exist, a NOT_FOUND error is returned.

```sql
UPDATE google.discoveryengine.sessions
SET 
data__displayName = '{{ displayName }}',
data__isPinned = {{ isPinned }},
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__state = '{{ state }}',
data__turns = '{{ turns }}',
data__userPseudoId = '{{ userPseudoId }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND data_stores_id = '{{ data_stores_id }}' --required
AND sessions_id = '{{ sessions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
displayName,
endTime,
isPinned,
labels,
pendingAsyncAssistOperationId,
startTime,
state,
turns,
userPseudoId;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_collections_data_stores_sessions_delete"
    values={[
        { label: 'projects_locations_collections_data_stores_sessions_delete', value: 'projects_locations_collections_data_stores_sessions_delete' },
        { label: 'projects_locations_collections_engines_sessions_delete', value: 'projects_locations_collections_engines_sessions_delete' },
        { label: 'projects_locations_data_stores_sessions_delete', value: 'projects_locations_data_stores_sessions_delete' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_sessions_delete">

Deletes a Session. If the Session to delete does not exist, a NOT_FOUND error is returned.

```sql
DELETE FROM google.discoveryengine.sessions
WHERE locations_id = '{{ locations_id }}' --required
AND collections_id = '{{ collections_id }}' --required
AND data_stores_id = '{{ data_stores_id }}' --required
AND sessions_id = '{{ sessions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_collections_engines_sessions_delete">

Deletes a Session. If the Session to delete does not exist, a NOT_FOUND error is returned.

```sql
DELETE FROM google.discoveryengine.sessions
WHERE locations_id = '{{ locations_id }}' --required
AND collections_id = '{{ collections_id }}' --required
AND engines_id = '{{ engines_id }}' --required
AND sessions_id = '{{ sessions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_sessions_delete">

Deletes a Session. If the Session to delete does not exist, a NOT_FOUND error is returned.

```sql
DELETE FROM google.discoveryengine.sessions
WHERE locations_id = '{{ locations_id }}' --required
AND data_stores_id = '{{ data_stores_id }}' --required
AND sessions_id = '{{ sessions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
